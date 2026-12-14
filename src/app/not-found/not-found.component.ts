import { Component, inject } from '@angular/core';
import { Router, RouterLink} from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styleUrl: './not-found.component.css',
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {

  private router = inject(Router);

  get invalidUrl(): string {
    return this.router.url;
  }
}
