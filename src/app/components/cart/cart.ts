import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { environment } from '../../../environments/environment';
import { plat } from '../../models/plat';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  

  menuService = inject(MenuService);
  carts= signal<plat[]>

  restaurantName = environment.restaurantName;

  categorieSelectionnee = signal('Toutes');

  recherche = signal('');

  platsFiltres = computed(() => {

    const menu = this.menuService.menu.value() ?? [];

    const categorie = this.categorieSelectionnee();

    const recherche = this.recherche().toLowerCase();

    return menu.filter(plat => {

      const correspondCategorie =
        categorie === 'Toutes' ||
        plat.categorie === categorie;

      const correspondRecherche =
        plat.nom.toLowerCase().includes(recherche);

      return correspondCategorie && correspondRecherche;
    });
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

