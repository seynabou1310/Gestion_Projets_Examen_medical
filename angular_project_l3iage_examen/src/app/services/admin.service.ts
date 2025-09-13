import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User { id: number; name: string; email: string; role: string; }
export interface Specialty { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> { return this.http.get<User[]>(`${this.apiUrl}/users`); }
  deleteUser(id: number) { return this.http.delete(`${this.apiUrl}/users/${id}`); }

  getSpecialties(): Observable<Specialty[]> { return this.http.get<Specialty[]>(`${this.apiUrl}/specialties`); }
  deleteSpecialty(id: number) { return this.http.delete(`${this.apiUrl}/specialties/${id}`); }

  getStats(): Observable<any> { return this.http.get<any>(`${this.apiUrl}/stats`); }
}
