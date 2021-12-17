import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatRadioButton } from '@angular/material/radio';
import { BankAccount } from '@app/core/models/paymentAccount.model';

@Component({
  selector: 'do-bank-account-card',
  templateUrl: './bank-account-card.component.html',
  styleUrls: ['./bank-account-card.component.scss'],
})
export class BankAccountComponent {
  @Input() public bankAccount: BankAccount;

  @Output() public selectPayment: EventEmitter<BankAccount | null> = new EventEmitter();

  public onSelectPayment(bankAccount: BankAccount, radio: MatRadioButton): void {
    // eslint-disable-next-line no-param-reassign
    radio.checked = !radio.checked;
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    const selectedBankAccount = radio.checked ? bankAccount : null;
    this.selectPayment.emit(selectedBankAccount);
  }
}
