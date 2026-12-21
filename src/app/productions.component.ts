import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Injectable, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, map, shareReplay, Subscription } from 'rxjs';

interface Performance {
  date: string;
  time?: string | null;
  venue?: string | null;
  prices?: string | null;
  tickets?: string | null;
}

interface Production {
  title: string;
  status: string;
  performances?: Performance[] | null;
  description?: string | null;
  poster?: string | null;
  thumbnail?: string;
  photos?: string[] | null;
  gallery?: { full: string; thumbnail: string }[];
  reviews?: { source: string; text?: string | null; url?: string | null }[] | null;
  credits?: string | null;
}

function localImage(url: string) {
  return url.replace(/^\/northernlightstheatre\/assets\//, 'assets/');
}

@Injectable()
export class ProductionCatalogue {
  readonly entries = this.http.get<Production[]>('assets/content/productions.json').pipe(
    map(entries => entries.map(entry => ({
      ...entry,
      poster: entry.poster && localImage(entry.poster),
      gallery: entry.gallery ?? entry.photos?.map(url => ({
        full: localImage(url), thumbnail: localImage(url)
      }))
    }))),
    shareReplay(1)
  );

  constructor(private http: HttpClient) {}
}

export function productionsForPage(entries: Production[], previous: boolean, today: string) {
  const occurrences = new Map<string, number>();
  return entries
    .map(production => {
      const occurrence = occurrences.get(production.title) || 0;
      occurrences.set(production.title, occurrence + 1);
      if (!production.performances?.length) {
        return { ...production, occurrence, performances: [], sortDate: null };
      }
      const schedule = [...production.performances].sort((a, b) =>
        a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '')
      );
      const remaining = schedule.filter(performance => performance.date >= today);
      const completed = production.status === 'Completed' || !remaining.length;
      return {
        ...production,
        occurrence,
        status: completed ? 'Completed' : production.status,
        performances: completed ? schedule : remaining,
        sortDate: completed ? schedule[schedule.length - 1].date : remaining[0].date
      };
    })
    .filter(production => (production.status === 'Completed') === previous)
    .sort((a, b) => {
      if (!a.sortDate) return b.sortDate ? 1 : 0;
      if (!b.sortDate) return -1;
      return previous ? b.sortDate.localeCompare(a.sortDate) : a.sortDate.localeCompare(b.sortDate);
    });
}

@Component({
  selector: 'app-productions',
  templateUrl: './productions.component.html',
  styleUrls: ['./productions.component.css']
})
export class ProductionsComponent implements OnDestroy {
  readonly previous: boolean = this.route.snapshot.data['previous'];
  readonly listPath = this.previous ? '/previous' : '/upcoming';
  readonly heading = this.previous ? 'Previous Productions' : 'Upcoming Productions';
  readonly pageSize = this.previous ? 12 : 6;
  listings: ReturnType<typeof productionsForPage> = [];
  years: string[] = [];
  year = '';
  page = 1;
  pageCount = 1;
  loading = true;
  failed = false;
  private readonly subscription: Subscription;

  get selected() {
    const { title, occurrence = 0 } = this.route.snapshot.params;
    if (!title) return undefined;
    return this.listings.find(item => item.title === title && item.occurrence === Number(occurrence));
  }

  constructor(private route: ActivatedRoute, private router: Router, catalogue: ProductionCatalogue) {
    const entries = catalogue.entries.pipe(
      map(items => {
        const all = productionsForPage(items, this.previous, formatDate(new Date(), 'yyyy-MM-dd', 'en'));
        const years = new Set<string>();
        if (this.previous) {
          for (const item of all) {
            for (const performance of item.performances) years.add(performance.date.slice(0, 4));
          }
        }
        return { all, years: [...years].sort().reverse() };
      })
    );
    this.subscription = combineLatest([entries, route.queryParamMap]).subscribe({
      next: ([{ all, years }, params]) => {
        this.loading = false;
        this.years = years;
        const year = params.get('year') || '';
        this.year = years.includes(year) ? year : '';
        this.listings = this.year
          ? all.filter(item => item.performances.some(performance => performance.date.startsWith(this.year)))
          : all;
        this.pageCount = Math.max(1, Math.ceil(this.listings.length / this.pageSize));
        const page = Number(params.get('page'));
        this.page = Number.isInteger(page) ? Math.min(this.pageCount, Math.max(1, page)) : 1;
      },
      error: error => {
        this.loading = false;
        this.failed = true;
        console.error('Unable to load productions', error);
      }
    });
  }

  filterYear(year: string) {
    this.router.navigate([this.listPath], { queryParams: { year: year || null } });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
