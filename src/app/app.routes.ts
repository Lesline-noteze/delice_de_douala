import { Routes } from '@angular/router';
import { Connexion } from './components/connexion/connexion';

import { Accueil } from './components/accuei/accuei';
import { Restaurantlist } from './components/restaurantlist/restaurantlist';
import { DetailPlat } from './components/detail-plat/detail-plat';

export const routes: Routes = [

  {
    path: '',
    component: Accueil
  },

  {
    path: 'restaurants',
    component: Restaurantlist
  },

  {
    path: 'plats/:id',
    component: DetailPlat
  },

  {
   path:'connexion',
   component: Connexion
  }

];
   
  

