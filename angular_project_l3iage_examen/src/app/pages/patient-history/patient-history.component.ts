import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-patient-history',
  templateUrl: './patient-history.component.html',
  styleUrls: ['./patient-history.component.css']
})
export class PatientHistoryComponent implements OnInit {
  appointments: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments() {
    this.http.get('http://127.0.0.1:8000/api/patient/appointments')
      .subscribe((res: any) => {
        this.appointments = res;
      });
  }

  downloadPDF(id: number) {
    console.log("Téléchargement du PDF pour RDV", id);
    // Plus tard : appel API backend qui renvoie le PDF
  }
}
