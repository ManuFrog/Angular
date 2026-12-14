import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Location } from '../models/location';
import { LocationService } from '../services/location.service';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css',
})
export class LocationsComponent implements OnInit {
  private locationService = inject(LocationService);

  locations: Location[] = [];

  ngOnInit(): void {
    this.locations = this.locationService.getLocations();
  }
}
