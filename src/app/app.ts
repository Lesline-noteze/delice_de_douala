import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { restaurant } from './models/restaurant';
import { Header } from './components/header/header';
import { Restaurantlist } from './components/restaurantlist/restaurantlist';
import { Cart } from './components/cart/cart';
import { Hero } from './components/hero/hero';
import { Accueil } from './components/accuei/accuei';


@Component({
  selector: 'app-root',
  imports: [Header, Restaurantlist,Accueil,  RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('delice-de-douala');
  restaurants= signal<restaurant[]>([
    {
      id:1, name:'le caléo doré', district:'Akwa', specialty:'ndolè aux crevettes', currentRating:0
    },
     {
      id:2, name:'Chez Madame Ngono', district:'Bonapriso', specialty:'Eru aux pied de boeuf', currentRating:0
    },
     {
      id:3, name:'La fourchette Camerounaise', district:'Bonanjo', specialty:'poulet DG', currentRating:0
    },
     {
      id:4, name:'Saveur du wouri', district:'Bonamoussadi', specialty:'Poisson braisé', currentRating:0
    },
     {
      id:5, name:'L akwa gourmand', district:'Akwa', specialty:'Bobolo et sauce arachide', currentRating:0
    },
     {
      id:6, name:'le royal de bali', district:'Bali', specialty:'Koki et plantain', currentRating:0
    }
  ])
  ratedCount = computed(() =>

  this.restaurants().filter(
    restaurant => restaurant.currentRating > 0
  ).length

);
updateRating(event: { id:number; rating:number }) {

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
