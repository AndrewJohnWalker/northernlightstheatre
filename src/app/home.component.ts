import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <h1 class="wordmark">Northern Lights <span>Theatre</span></h1>
    <div class="intro">
      <p>Northern Lights Theatre is an independent theatre company based in Sheffield, founded in 2025.</p>
      <p>We bring together local creative talent to tell compelling stories, from original writing to fresh interpretations of much-loved classics.</p>
      <p>Our ambition is to create entertaining, imaginative and accessible theatre, finding interesting ways to bring stories to life and share them with our audiences.</p>
    </div>
    <a class="cta" routerLink="/upcoming">View upcoming productions <span aria-hidden="true">&rarr;</span></a>
  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}
