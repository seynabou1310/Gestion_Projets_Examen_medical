import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard-doctor',
  templateUrl: './dashboard-doctor.component.html',
  styleUrls: ['./dashboard-doctor.component.css']
})
export class DashboardDoctorComponent implements OnInit {
  appointments: any[] = [];

  ngOnInit(): void {
    // données mock pour demo — plus tard récupérer via API
    this.appointments = [
      { id: 1, patient_name: 'Nom Patient', date: '12/09/2025 14:00', status: 'Confirmé', payment_status: 'Payé' },
      { id: 2, patient_name: 'Autre Patient', date: '13/09/2025 10:00', status: 'En attente', payment_status: 'En attente' }
    ];
  }

  validateAppointment(id: number) {
    console.log('Valider RDV id=', id);
    // TODO: appel API pour valider
    const appt = this.appointments.find(a => a.id === id);
    if (appt) appt.status = 'Confirmé';
  }

  refuseAppointment(id: number) {
    console.log('Refuser RDV id=', id);
    // TODO: appel API pour refuser
    const appt = this.appointments.find(a => a.id === id);
    if (appt) appt.status = 'Refusé';
  }
}
