import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api'; // ton backend Laravel

  constructor(private http: HttpClient) {}

  // 🔑 Login
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // 👩‍⚕️ Liste des médecins
  getDoctors(): Observable<any> {
    return this.http.get(`${this.apiUrl}/doctors`);
  }
}
