import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Appointment {
  id: number;
  doctorName: string;
  date: string;
  time: string;
  statusPayment: string;
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/patient/appointments`);
  }

  downloadPDF(id: number) {
    return this.http.get(`${this.apiUrl}/appointments/${id}/pdf`, { responseType: 'blob' });
  }
}
