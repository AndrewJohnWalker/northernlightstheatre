import { Component } from '@angular/core';

@Component({
  selector: 'app-get-involved',
  template: `
    <h1>Get Involved</h1>
    <p>Interested in performing on stage or helping behind the scenes?</p>
    <p>Tell us what you’d like to do and ask about our next production.</p>
    <a routerLink="/contact">Contact Us <span aria-hidden="true">&rarr;</span></a>
  `
})
export class GetInvolvedComponent {}
