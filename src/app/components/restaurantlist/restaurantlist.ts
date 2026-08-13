import { Component, inject } from '@angular/core';
import { Restaurantcard } from '../restaurantcard/restaurantcard';
import { RestaurantService } from '../../services/restaurant';

@Component({
  selector: 'app-restaurantlist',
  standalone: true,
  imports: [Restaurantcard],
  templateUrl: './restaurantlist.html',
  styleUrl: './restaurantlist.css',
})
export class Restaurantlist {

  private restaurantService = inject(RestaurantService);

  restaurants = this.restaurantService.restaurants;

  onRestaurantRated(event: { id: number; rating: number }) {
    this.restaurantService.updateRating(event);
  }
}