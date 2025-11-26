import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AllcarsComponent } from './allcars/allcars.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HeadingPageComponent } from './heading-page/heading-page.component';
import { PopularRentalDealsComponent } from './popular-rental-deals/popular-rental-deals.component';
import { HowItWorkComponent } from './how-it-work/how-it-work.component';
import { WHYCHOOSEUSComponent } from './why-choose-us/why-choose-us.component';
import { WhatPeopleSayComponent } from './what-people-say/what-people-say.component';
import { DownloadAppComponent } from './download-app/download-app.component';
import { FooterComponent } from './footer/footer.component';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { CarDetailsComponent } from './car-details/car-details.component';

const httpLoaderFactory: (http: HttpClient) => TranslateHttpLoader = (
  http: HttpClient
) => new TranslateHttpLoader(http, '../assets/i18n/', '.json');
@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,
    AllcarsComponent,
    NavbarComponent,
    HeadingPageComponent,
    PopularRentalDealsComponent,
    HowItWorkComponent,
    WHYCHOOSEUSComponent,
    WhatPeopleSayComponent,
    DownloadAppComponent,
    FooterComponent,
    CarDetailsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,

    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
