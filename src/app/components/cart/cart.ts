import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MenuService } from '../../services/menu-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  
  menuService = inject(MenuService);

 restaurantName = environment.restaurantName;

  categorieSelectionnee = signal('Toutes');

  platsFiltres = computed(() => {

    const menu = this.menuService.menu.value() ?? [];
    const categorie = this.categorieSelectionnee();

    if (categorie === 'Toutes') {
      return menu;
    }

    return menu.filter(
      plat => plat.categorie === categorie
    );

  });

  

  timer = toSignal(
    interval(5000),
    { initialValue: 0 }
  );

  platDuJour = computed(() => {

    const menu = this.menuService.menu.value() ?? [];

   
    const compteur = this.timer();

    if (menu.length === 0) {
      return null;
    }

    const index = compteur % menu.length;

    return menu[index];

  });

}