import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import shows from '../content/shows.json';

interface Performance {
  date: string;
  time?: string | null;
  venue?: string | null;
  prices?: string | null;
  tickets?: string | null;
}

interface Show {
  title: string;
  status: string;
  performances: Performance[];
  description?: string | null;
  poster?: string | null;
  photos?: string[] | null;
  reviews?: { source: string; text?: string | null; url?: string | null }[] | null;
  credits?: string | null;
}

export function showsForPage(entries: Show[], previous: boolean, today: string) {
  return entries
    .map(show => {
      const schedule = [...show.performances].sort((a, b) =>
        a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '')
      );
      if (!schedule.length) {
        throw new Error(`Missing performance dates for ${show.title}`);
      }
      const remaining = schedule.filter(performance => performance.date >= today);
      const completed = show.status === 'Completed' || !remaining.length;
      return {
        ...show,
        status: completed ? 'Completed' : show.status,
        performances: completed ? schedule : remaining,
        sortDate: completed ? schedule[schedule.length - 1].date : remaining[0].date
      };
    })
    .filter(show => (show.status === 'Completed') === previous)
    .sort((a, b) => previous ? b.sortDate.localeCompare(a.sortDate) : a.sortDate.localeCompare(b.sortDate));
}

@Component({
  selector: 'app-shows',
  templateUrl: './shows.component.html',
  styleUrls: ['./shows.component.css']
})
export class ShowsComponent {
  readonly previous: boolean = this.route.snapshot.data['previous'];
  readonly listings = showsForPage(shows, this.previous, formatDate(new Date(), 'yyyy-MM-dd', 'en'));

  constructor(private route: ActivatedRoute) {}
}
