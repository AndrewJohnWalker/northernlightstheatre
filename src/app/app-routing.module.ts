import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductionsComponent } from './productions.component';
import { ContactComponent } from './contact.component';
import { HomeComponent } from './home.component';
import { GetInvolvedComponent } from './get-involved.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'upcoming', component: ProductionsComponent, data: { previous: false } },
  { path: 'upcoming/:title', component: ProductionsComponent, data: { previous: false } },
  { path: 'previous', component: ProductionsComponent, data: { previous: true } },
  { path: 'previous/:title', component: ProductionsComponent, data: { previous: true } },
  { path: 'get-involved', component: GetInvolvedComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true, scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
