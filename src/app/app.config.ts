import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { LocationStub } from './stubs/location.stub';
import { MeteoStub} from './stubs/meteo.stub';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    { provide: LocationStub, useValue: new LocationStub() },
    { provide: MeteoStub, useValue: new MeteoStub() }
  ]
};
