import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CashBook} from '@app/core/models';


@Component({
  selector: 'do-transaction-fields',
  templateUrl: './transaction-fields.component.html'
})
export class TransactionFieldsComponent implements OnInit {

  @Input() formGroup: FormGroup;
  @Input() cashBooks: CashBook[];

  @Output() onSelectCashBook = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

}
