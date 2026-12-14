import { Routes } from '@angular/router';
import { LocationsComponent } from './locations/locations.component'
import { DetailsComponent } from './details/details.component';
import { NotFoundComponent} from './not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: LocationsComponent,
    pathMatch: 'full'
  },
  {
    path: 'details/:id',
    component: DetailsComponent
  },
  {
    path: '**',
    component: NotFoundComponent
  },
];
