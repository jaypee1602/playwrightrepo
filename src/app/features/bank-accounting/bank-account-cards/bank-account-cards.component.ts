import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BankAccount } from '@app/shared/models/paymentAccount.model';

@Component({
  selector: 'do-bank-account-cards',
  templateUrl: './bank-account-cards.component.html',
  styleUrls: ['./bank-account-cards.component.scss'],
})
export class BankAccountCardsComponent {
  @Input() public bankAccounts: BankAccount[];

  @Output() public selectPayment: EventEmitter<BankAccount> = new EventEmitter();
}
