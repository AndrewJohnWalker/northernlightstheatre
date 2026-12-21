import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <h1 class="wordmark">Northern Lights <span>Theatre</span></h1>
    <a class="cta" routerLink="/upcoming">View upcoming productions <span aria-hidden="true">&rarr;</span></a>
  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}
