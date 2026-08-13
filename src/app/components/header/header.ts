
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  ratedCount = input<number>(0);

  menutoggle = false;

  toggle() {
    this.menutoggle = !this.menutoggle;
  }

}

