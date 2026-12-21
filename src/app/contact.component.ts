import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
    <h1>Contact Us</h1>
    <a href="mailto:info@northernlightstheatre.co.uk">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="2" y="4" width="20" height="16" rx="3"/>
        <path d="M3 6l9 7 9-7"/>
      </svg>
      info@northernlightstheatre.co.uk
    </a>
    <nav aria-label="Social media">
      <a href="https://www.facebook.com/p/Northern-Lights-Theatre-61591850789789/">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 1a11 11 0 0 0-1.7 21.87v-7.7H7.5V12h2.8V9.6c0-2.76 1.64-4.3 4.16-4.3 1.2 0 2.46.22 2.46.22v2.71h-1.4c-1.37 0-1.8.85-1.8 1.72V12h3.06l-.49 3.17h-2.57v7.7A11 11 0 0 0 12 1Z"/>
        </svg>
        Facebook
      </a>
      <a href="https://www.instagram.com/northern_lights_theatre/">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2" y="2" width="20" height="20" rx="6"/>
          <circle cx="12" cy="12" r="4.5"/>
          <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none"/>
        </svg>
        Instagram
      </a>
    </nav>
  `,
  styles: [`
    a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      max-width: 100%;
    }
    svg { flex-shrink: 0; }
    nav {
      display: flex;
      justify-content: center;
      gap: 28px;
      margin-top: min(5vh, 36px);
    }
    nav a { padding: 10px 0; }
  `]
})
export class ContactComponent {}
