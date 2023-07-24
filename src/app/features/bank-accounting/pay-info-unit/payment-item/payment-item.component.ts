import { Component, Input } from '@angular/core';

@Component({
  selector: 'do-payment-item',
  templateUrl: './payment-item.component.html',
  styleUrls: ['./payment-item.component.scss'],
})
export class PaymentItemComponent {
  @Input() public paymentItem;
}
