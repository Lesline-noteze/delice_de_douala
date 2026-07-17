import { Component ,input,output} from '@angular/core';
import { Restaurantcard} from '../restaurantcard/restaurantcard';
import { StarRating } from '../star-rating/star-rating';
import { restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-restaurantlist',
  imports: [StarRating,Restaurantcard],
  templateUrl: './restaurantlist.html',
  styleUrl: './restaurantlist.css',
})
export class Restaurantlist {
  restaurants=input.required<restaurant[]>();
  restaurantRated= output<{
    id:number;
    rating:number;
  }>();
}
