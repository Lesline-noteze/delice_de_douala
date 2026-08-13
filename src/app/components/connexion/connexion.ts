import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {

  user: User = {
    id: 1,
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  };

  connecter() {
    console.log('connecté', this.user);
  }

}