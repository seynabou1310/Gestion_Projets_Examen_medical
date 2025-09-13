import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  token: string = '';

  constructor(private http: HttpClient) {}

  login() {
    // Assure-toi que c'est à l'intérieur de la méthode
    this.http.post<{ token: string }>('http://127.0.0.1:8000/api/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        console.log('Token reçu :', res.token);
        this.token = res.token;

        // Exemple : récupérer les docteurs après login
        this.http.get('http://127.0.0.1:8000/api/doctors', {
          headers: new HttpHeaders({
            Authorization: `Bearer ${this.token}`
          })
        }).subscribe({
          next: (data) => console.log('Docteurs :', data),
          error: (err) => console.error('Erreur API :', err)
        });
      },
      error: (err) => console.error('Erreur login :', err)
    });
  }
}
