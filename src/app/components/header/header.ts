import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  ratedCount = input<number>();
  menutoggle = false;
  toggle(){

    this.menutoggle=!this.menutoggle;
  }
  }
