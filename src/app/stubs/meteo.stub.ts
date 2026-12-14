import { Meteo } from '../models/meteo';

export class MeteoStub {
  private measurements: Meteo[] = [
    {
      id: 1,
      locationId: 1,
      date: '2026-12-13',
      celsius: 1,
      humidity: 80,
      pressure: 1015,
      wind: 12,
      description: 'Śnieg',
    },
    {
      id: 2,
      locationId: 1,
      date: '2026-12-14',
      celsius: -1,
      humidity: 60,
      pressure: 1013,
      wind: 20,
      description: 'Śnieg',
    },
    {
      id: 3,
      locationId: 2,
      date: '2026-12-14',
      celsius: -4,
      humidity: 70,
      pressure: 1017,
      wind: 40,
      description: 'Śnieg z deszczem',
    },
    {
      id: 4,
      locationId: 3,
      date: '2026-12-15',
      celsius: 0,
      humidity: 30,
      pressure: 1016,
      wind: 40,
      description: 'Pochmurno',
    },
    {
      id: 5,
      locationId: 4,
      date: '2026-12-15',
      celsius: -1,
      humidity: 60,
      pressure: 1013,
      wind: 20,
      description: 'Słonecznie',
    },
    {
      id: 6,
      locationId: 4,
      date: '2026-12-16',
      celsius: -5,
      humidity: 10,
      pressure: 1015,
      wind: 50,
      description: 'Śnieg',
    },
    {
      id: 7,
      locationId: 5,
      date: '2026-12-17',
      celsius: -3,
      humidity: 50,
      pressure: 1014,
      wind: 80,
      description: 'Grad',
    }
  ];

  public getMeasurements(locationId: number): Meteo[] {
    return this.measurements.filter(
      measurement => measurement.locationId === locationId
    );
  }
}
