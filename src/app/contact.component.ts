import { Component } from '@angular/core';
import contact from '../content/contact.json';

@Component({
  selector: 'app-contact',
  template: `
    <h1>Contact</h1>
    <p>{{ contact.message }}</p>
    <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
  `
})
export class ContactComponent {
  readonly contact = contact;
}
