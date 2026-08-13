import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RestaurantService } from '../../services/restaurant';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  private restaurantService = inject(RestaurantService);

  ratedCount = this.restaurantService.ratedCount;

  menutoggle = false;

  toggle() {
    this.menutoggle = !this.menutoggle;
  }
}