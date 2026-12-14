import { Injectable, inject } from '@angular/core';
import { Meteo } from '../models/meteo';
import { MeteoStub } from '../stubs/meteo.stub';

@Injectable({
  providedIn: 'root'
})
export class MeteoService {
  private stub = inject(MeteoStub);

  public getMeasurements(locationId: number): Meteo[] {
    return this.stub.getMeasurements(locationId);
  }
}
