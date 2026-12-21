import { Component } from '@angular/core';
import { AuditionsService } from './auditions.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  menuOpen = false;

  constructor(readonly auditions: AuditionsService) {}
}
