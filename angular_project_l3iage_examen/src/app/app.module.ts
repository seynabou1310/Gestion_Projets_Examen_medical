import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';

// Optionnel : si tu as installé ngx-stripe
import { NgxStripeModule } from 'ngx-stripe';

// Composants
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ChatIAComponent } from './components/chat-ia/chat-ia.component';

// Pages
import { SignupComponent } from './pages/signup/signup.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardDoctorComponent } from './pages/dashboard-doctor/dashboard-doctor.component';
import { DashboardPatientComponent } from './pages/dashboard-patient/dashboard-patient.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { SearchDoctorsComponent } from './pages/search-doctors/search-doctors.component';
import { AppointmentComponent } from './pages/appointment/appointment.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { PatientHistoryComponent } from './pages/patient-history/patient-history.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ChatIAComponent,
    SignupComponent,
    LoginComponent,
    DashboardDoctorComponent,
    DashboardPatientComponent,
    PaymentComponent,
    SearchDoctorsComponent,
    AppointmentComponent,
    AdminDashboardComponent,
    PatientHistoryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    // NgxStripeModule.forRoot('TA_CLE_STRIPE_TEST') // si tu veux Stripe
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
