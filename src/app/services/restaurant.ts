import { Injectable, computed, signal } from '@angular/core';
import { restaurant } from '../models/restaurant';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

  restaurants = signal<restaurant[]>([
    {
      id: 1,
      name: 'Le Caléo Doré',
      district: 'Akwa',
      specialty: 'Ndolè aux crevettes',
      currentRating: 0,
      imageUrl: 'assets/images/r1.jpg'
    },
    {
      id: 2,
      name: 'Chez Madame Ngono',
      district: 'Bonapriso',
      specialty: 'Eru aux pieds de bœuf',
      currentRating: 0,
      imageUrl: 'assets/images/r2.jpg'
    },
    {
      id: 3,
      name: 'La Fourchette Camerounaise',
      district: 'Bonanjo',
      specialty: 'Poulet DG',
      currentRating: 0,
      imageUrl: 'assets/images/r3.jpg'
    },
    {
      id: 4,
      name: 'Saveur du Wouri',
      district: 'Bonamoussadi',
      specialty: 'Poisson braisé',
      currentRating: 0,
      imageUrl: 'assets/images/r4.jpg'
    },
    {
      id: 5,
      name: "L'Akwa Gourmand",
      district: 'Akwa',
      specialty: 'Bobolo et sauce arachide',
      currentRating: 0,
      imageUrl: 'assets/images/r5.jpg'
    },
    {
      id: 6,
      name: 'Le Royal de Bali',
      district: 'Bali',
      specialty: 'Koki et plantain',
      currentRating: 0,
      imageUrl: 'assets/images/r6.jpg'
    }
  ]);

  ratedCount = computed(() =>
    this.restaurants().filter(
      restaurant => restaurant.currentRating > 0
    ).length
  );

  updateRating(event: { id: number; rating: number }) {

    this.restaurants.update(restaurants =>
      restaurants.map(restaurant =>
        restaurant.id === event.id
          ? {
              ...restaurant,
              currentRating: event.rating
            }
          : restaurant
      )
    );

  }
}