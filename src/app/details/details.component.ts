import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDividerModule } from '@angular/material/divider';

import { Location } from '../models/location';
import { Meteo } from '../models/meteo';

import { LocationService } from '../services/location.service';
import { MeteoService } from '../services/meteo.service';

@Component({
  selector: 'app-details',
  imports: [RouterLink, MatTableModule, MatCardModule, MatButtonModule, MatIconModule, MatButtonToggleModule,MatDividerModule],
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

  variant = signal<number>(1);

  displayedColumns = [
    'date',
    'celsius',
    'humidity',
    'pressure',
    'wind',
    'description'
  ];

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      this.id.set(id);

      this.location.set(this.locationService.getLocation(id));

      this.measurements.set(this.meteoService.getMeasurements(id));
    });
  }
}
