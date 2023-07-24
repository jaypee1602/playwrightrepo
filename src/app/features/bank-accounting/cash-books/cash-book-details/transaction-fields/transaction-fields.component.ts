import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CashBook } from '@app/shared/models';

@Component({
  selector: 'do-transaction-fields',
  templateUrl: './transaction-fields.component.html',
})
export class TransactionFieldsComponent {
  @Input() formGroup: FormGroup;

  @Input() cashBooks: CashBook[];

  @Output() selectCashBook = new EventEmitter<CashBook>();
}
