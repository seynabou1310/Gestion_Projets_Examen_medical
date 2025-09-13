import { Component, OnInit } from '@angular/core';
import { DoctorService } from './services/doctor.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'angular_project_l3iage_examen';
  doctors: any[] = [];

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    // Remplace 'ton_token_ici' par le token que tu as reçu de Laravel
    const token = 'ton_token_ici';

    this.doctorService.getDoctors(token).subscribe(
      data => {
        console.log('Données reçues :', data);
        this.doctors = data;
      },
      error => {
        console.error('Erreur API :', error);
      }
    );
  }
}
