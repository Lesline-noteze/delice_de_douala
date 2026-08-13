
import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Cart } from '../cart/cart';

@Component({
  selector: 'app-accuei',
  imports: [
    Hero,
    Cart
  ],
  templateUrl: './accuei.html',
  styleUrl: './accuei.css'
})
export class Accueil {

}

