import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductionCatalogue, ProductionsComponent } from './productions.component';

const routes: Routes = [
  { path: 'upcoming', component: ProductionsComponent, data: { previous: false } },
  { path: 'upcoming/:title', component: ProductionsComponent, data: { previous: false } },
  { path: 'previous', component: ProductionsComponent, data: { previous: true } },
  { path: 'previous/:title', component: ProductionsComponent, data: { previous: true } }
];

@NgModule({
  declarations: [ProductionsComponent],
  imports: [CommonModule, HttpClientModule, RouterModule.forChild(routes)],
  providers: [ProductionCatalogue]
})
export class ProductionsModule {}
