import { Component } from '@angular/core';
import { AuditionsService } from './auditions.service';

@Component({
  selector: 'app-get-involved',
  template: `
    <h1>Get Involved</h1>
    <ng-container *ngIf="auditions.state | async as state">
      <p *ngIf="state.failed" role="alert">Audition notices could not be loaded. Please contact us for details.</p>
      <section *ngIf="state.notices.length" aria-labelledby="auditions-heading">
        <h2 id="auditions-heading">Auditions</h2>
        <article *ngFor="let notice of state.notices">
          <h3>{{ notice.title }}</h3>
          <p>{{ notice.description }}</p>
          <p>Apply by <time [attr.datetime]="notice.deadline">{{ notice.deadline | date:'d MMMM yyyy' }}</time></p>
          <a *ngIf="notice.applicationUrl" class="cta" [href]="notice.applicationUrl">
            Application form <span aria-hidden="true">&nearr;</span>
          </a>
        </article>
      </section>
    </ng-container>
    <p>Interested in performing on stage or helping behind the scenes?</p>
    <p>Tell us what you’d like to do and ask about our next production.</p>
    <a routerLink="/contact">Contact Us <span aria-hidden="true">&rarr;</span></a>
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
    h3 { margin: 0; font: normal 30px Georgia, serif; }
    time { color: var(--mint); }
  `]
})
export class GetInvolvedComponent {
  constructor(readonly auditions: AuditionsService) {}
}
