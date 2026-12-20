import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import shows from '../content/shows.json';

interface Show {
  title: string;
  start: string;
  final?: string | null;
  venue?: string | null;
  description?: string | null;
  poster?: string | null;
  tickets?: string | null;
}

export function showsForPage(entries: Show[], previous: boolean, today: string): Show[] {
  const end = (show: Show) => show.final || show.start;
  return entries
    .filter(show => (end(show) < today) === previous)
    .sort((a, b) => previous ? end(b).localeCompare(end(a)) : a.start.localeCompare(b.start));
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
