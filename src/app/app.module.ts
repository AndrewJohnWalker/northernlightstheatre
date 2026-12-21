import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductionsComponent } from './productions.component';
import { ContactComponent } from './contact.component';
import { HomeComponent } from './home.component';
import { GetInvolvedComponent } from './get-involved.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductionsComponent,
    GetInvolvedComponent,
    ContactComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
