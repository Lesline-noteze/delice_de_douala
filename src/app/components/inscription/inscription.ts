import { Component, signal } from '@angular/core';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  user = <User>(
    { id: 0, firstName: '', lastName: '', email: '', password: '' }
  );
  confirm = "";
  get passwordv(): boolean {
    return this.user.password === this.confirm;
  }
  soumettre(): void {
    if (!this.passwordv) {
      alert("Mot de passe incorrect ❌");
    }else{
      alert("inscription reussie 🎉");
      console.log(this.user.id)
    }
  }
}
