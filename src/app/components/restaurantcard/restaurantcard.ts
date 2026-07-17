import { Component ,input, output} from '@angular/core';
import { restaurant } from '../../models/restaurant';
import { StarRating } from '../star-rating/star-rating';

@Component({
  selector: 'app-restaurantcard',
  imports: [StarRating],
  templateUrl: './restaurantcard.html',
  styleUrl: './restaurantcard.css',
})
export class Restaurantcard {
   restaurant = input.required< restaurant>();
  restaurantRated = output<{
    id: number;
    rating: number;
  }>();

  onRatingChanged(rating: number) {
    this.restaurantRated.emit({
      id: this.restaurant().id,
      rating
    });
  }

}
