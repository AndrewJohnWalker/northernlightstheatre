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
  performances: Performance[];
  description?: string | null;
  poster?: string | null;
  photos?: string[] | null;
  reviews?: { source: string; text?: string | null; url?: string | null }[] | null;
  credits?: string | null;
}

export function productionsForPage(entries: Production[], previous: boolean, today: string) {
  return entries
    .map(production => {
      const schedule = [...production.performances].sort((a, b) =>
        a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '')
      );
      if (!schedule.length) {
        throw new Error(`Missing performance dates for ${production.title}`);
      }
      const remaining = schedule.filter(performance => performance.date >= today);
      const completed = production.status === 'Completed' || !remaining.length;
      return {
        ...production,
        status: completed ? 'Completed' : production.status,
        performances: completed ? schedule : remaining,
        sortDate: completed ? schedule[schedule.length - 1].date : remaining[0].date
      };
    })
    .filter(production => (production.status === 'Completed') === previous)
    .sort((a, b) => previous ? b.sortDate.localeCompare(a.sortDate) : a.sortDate.localeCompare(b.sortDate));
}

@Component({
  selector: 'app-productions',
  templateUrl: './productions.component.html',
  styleUrls: ['./productions.component.css']
})
export class ProductionsComponent {
  readonly previous: boolean = this.route.snapshot.data['previous'];
  readonly listings = productionsForPage(productions, this.previous, formatDate(new Date(), 'yyyy-MM-dd', 'en'));

  constructor(private route: ActivatedRoute) {}
}
