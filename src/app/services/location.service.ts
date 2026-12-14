import { Injectable, inject } from '@angular/core';
import { Location } from '../models/location';
import { LocationStub } from '../stubs/location.stub';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private stub = inject(LocationStub);

  public getLocations(): Location[] {
    return this.stub.getLocations();
  }

  public getLocation(id: number): Location | undefined {
    return this.stub.getLocation(id);
  }
}
