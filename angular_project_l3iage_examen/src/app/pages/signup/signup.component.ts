import { Component } from '@angular/core';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  patient = {
    name: '',
    email: '',
    password: '',
    phone: ''
  };

  message: string = '';

  onSubmit() {
    // Pour l'instant on fait simple, juste afficher un message
    this.message = `Patient ${this.patient.name} inscrit avec succès !`;
    console.log('Formulaire envoyé :', this.patient);
  }
}
