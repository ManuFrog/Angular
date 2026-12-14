import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Location } from '../models/location';
import { Meteo } from '../models/meteo';

import { LocationService } from '../services/location.service';
import { MeteoService } from '../services/meteo.service';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private locationService = inject(LocationService);
  private meteoService = inject(MeteoService);

  id = signal<number>(0);

  location = signal<Location | undefined>(undefined);

  measurements = signal<Meteo[]>([]);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      this.id.set(id);

      this.location.set(this.locationService.getLocation(id));

      this.measurements.set(this.meteoService.getMeasurements(id));
    });
  }
}
