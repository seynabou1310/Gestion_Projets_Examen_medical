import { Component } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  paymentMode = '';
  cardName = '';
  cardNumber = '';
  cardExpiry = '';
  cardCvv = '';
  amount = 50; // Exemple, tu peux récupérer le montant réel du RDV
  paymentStatus = '';

  submitPayment() {
    if (this.paymentMode === 'carte') {
      // Simuler un paiement par carte
      if (this.cardName && this.cardNumber && this.cardExpiry && this.cardCvv) {
        this.paymentStatus = 'payé';
      } else {
        this.paymentStatus = 'en attente';
      }
    } else if (this.paymentMode === 'especes') {
      this.paymentStatus = 'en attente';
    } else {
      alert('Veuillez choisir un mode de paiement.');
      this.paymentStatus = '';
    }
  }
}
