export interface Meteo {
  id: number;
  locationId: number;
  date: string;
  celsius: number;
  humidity: number;
  pressure: number;
  wind: number;
  description: string;
}
