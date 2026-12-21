import { Component } from '@angular/core';
import { AuditionsService } from './auditions.service';

@Component({
  selector: 'app-get-involved',
  template: `
    <h1>Auditions</h1>
    <ng-container *ngIf="auditions.state | async as state">
      <p *ngIf="state.failed" role="alert">Audition notices could not be loaded. Please refresh the page to try again.</p>
      <p *ngIf="!state.failed && !state.notices.length">There are no current audition notices.</p>
      <article *ngFor="let notice of state.notices">
        <h2>{{ notice.title }}</h2>
        <p>{{ notice.description }}</p>
        <p>Apply by <time [attr.datetime]="notice.deadline">{{ notice.deadline | date:'d MMMM yyyy' }}</time></p>
        <a *ngIf="notice.applicationUrl" class="cta" [href]="notice.applicationUrl">
          Application form <span aria-hidden="true">&nearr;</span>
        </a>
      </article>
    </ng-container>
  `,
  styles: [`
    article {
      max-width: 640px;
      margin: 20px auto;
      padding: clamp(16px, 4vw, 32px);
      background: #050a18eb;
      border: 1px solid #ffffff24;
      border-radius: 12px;
      text-align: left;
    }
    h2 { margin: 0; font: normal 30px Georgia, serif; }
    time { color: var(--mint); }
  `]
})
export class GetInvolvedComponent {
  constructor(readonly auditions: AuditionsService) {}
}
