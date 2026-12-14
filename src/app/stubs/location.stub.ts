import { Location } from '../models/location';

export class LocationStub {
  private locations: Location[] = [
    { id: 1, city: 'Szczecin', country: 'Polska' },
    { id: 2, city: 'Gdynia', country: 'Polska' },
    { id: 3, city: 'Kraków', country: 'Polska' },
    { id: 4, city: 'Warszawa', country: 'Polska' },
    { id: 5, city: 'Berlin', country: 'Niemcy' },
    { id: 6, city: 'Paryż', country: 'Francja'}
  ];

  public getLocations(): Location[] {
    return this.locations;
  }

  public getLocation(id: number): Location | undefined {
    return this.locations.find(location => location.id === id);
  }
}
