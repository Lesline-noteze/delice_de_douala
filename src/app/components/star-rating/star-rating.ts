import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  currentRating=input.required<number>();
  ratingChanged=output<number>();

  stars = [1,2,3,4,5];

  rate(star:number){
    this.ratingChanged.emit(star)
  }
}
