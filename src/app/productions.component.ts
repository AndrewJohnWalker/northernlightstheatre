import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import productions from '../content/productions.json';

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
  photos?: string[] | null;
  reviews?: { source: string; text?: string | null; url?: string | null }[] | null;
  credits?: string | null;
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
export class ProductionsComponent {
  readonly previous: boolean = this.route.snapshot.data['previous'];
  readonly listPath = this.previous ? '/previous' : '/upcoming';
  readonly heading = this.previous ? 'Previous Productions' : 'Upcoming Productions';
  readonly listings = productionsForPage(productions, this.previous, formatDate(new Date(), 'yyyy-MM-dd', 'en'));

  get selected() {
    const { title, occurrence = 0 } = this.route.snapshot.params;
    if (!title) return undefined;
    return this.listings.find(item => item.title === title && item.occurrence === Number(occurrence));
  }

  constructor(private route: ActivatedRoute) {}
}
