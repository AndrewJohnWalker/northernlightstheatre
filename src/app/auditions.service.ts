import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, of, shareReplay } from 'rxjs';

interface Audition {
  title: string;
  description: string;
  deadline: string;
  applicationUrl?: string | null;
  published: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuditionsService {
  readonly state = this.http.get<Audition[]>('assets/content/auditions.json').pipe(
    map(entries => ({ notices: entries.filter(entry => entry.published === true), failed: false })),
    catchError(error => {
      console.error('Unable to load audition notices', error);
      return of({ notices: [], failed: true });
    }),
    shareReplay(1)
  );

  constructor(private http: HttpClient) {}
}
