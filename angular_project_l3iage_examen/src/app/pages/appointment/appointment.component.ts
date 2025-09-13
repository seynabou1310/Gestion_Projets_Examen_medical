import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {
  appointmentForm!: FormGroup;
  paymentStatus = '';
  paymentModes = ['En ligne', 'Au cabinet'];

  // mock doctors — plus tard récupérer via service HTTP
  doctors = [
    { id: 1, name: 'Dr. Pierre', specialty: 'Cardiologie' },
    { id: 2, name: 'Dr. Ndiaye', specialty: 'Dermatologie' }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.appointmentForm = this.fb.group({
      doctor: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      paymentMode: ['', Validators.required]
    });
  }

  onSubmit() {
    if (!this.appointmentForm.valid) return;
    console.log('Rendez-vous:', this.appointmentForm.value);
    // simuler paiement si en ligne
    if (this.appointmentForm.value.paymentMode === 'En ligne') {
      this.paymentStatus = 'En attente de paiement...';
      setTimeout(() => {
        this.paymentStatus = 'Payé';
        alert('Paiement simulé effectué ✅');
        // TODO: générer PDF / POST vers Laravel
      }, 1500);
    } else {
      this.paymentStatus = 'Paiement sur place';
      alert('Rendez-vous enregistré (paiement sur place).');
    }
    this.appointmentForm.reset();
  }
}
