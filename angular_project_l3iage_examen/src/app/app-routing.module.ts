import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Pages (assure-toi que ces fichiers existent avec ces noms/exports)
import { SignupComponent } from './pages/signup/signup.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardDoctorComponent } from './pages/dashboard-doctor/dashboard-doctor.component';
import { DashboardPatientComponent } from './pages/dashboard-patient/dashboard-patient.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { SearchDoctorsComponent } from './pages/search-doctors/search-doctors.component';
import { AppointmentComponent } from './pages/appointment/appointment.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { PatientHistoryComponent } from './pages/patient-history/patient-history.component';

const routes: Routes = [
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  { path: 'search-doctors', component: SearchDoctorsComponent },
  { path: 'appointment', component: AppointmentComponent },
  { path: 'payment', component: PaymentComponent },
  { path: 'dashboard-patient', component: DashboardPatientComponent },
  { path: 'dashboard-doctor', component: DashboardDoctorComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'patient-history', component: PatientHistoryComponent },

  { path: '', redirectTo: '/signup', pathMatch: 'full' },
  { path: '**', redirectTo: '/signup' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
