import { Routes } from '@angular/router';
import { Connexion } from './components/connexion/connexion';

import { Accueil } from './components/accuei/accuei';
import { Restaurantlist } from './components/restaurantlist/restaurantlist';
import { DetailPlat } from './components/detail-plat/detail-plat';
import { Inscription } from './components/inscription/inscription';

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
  },
   {
   path:'inscription',
   component: Inscription
  }

];
   
  

