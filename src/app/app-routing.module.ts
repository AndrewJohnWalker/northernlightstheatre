import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ContactComponent } from './contact.component';
import { HomeComponent } from './home.component';
import { GetInvolvedComponent } from './get-involved.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'get-involved', component: GetInvolvedComponent },
  { path: 'contact', component: ContactComponent },
  { path: '', loadChildren: () => import('./productions.module').then(m => m.ProductionsModule) },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true, scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
