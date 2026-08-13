import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Accueil } from './components/accuei/accuei';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Accueil,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}