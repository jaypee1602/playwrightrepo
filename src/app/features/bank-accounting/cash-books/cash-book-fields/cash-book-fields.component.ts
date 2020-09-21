import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CURRENCY_LIST} from '@app/constants';

@Component({
  selector: 'do-cash-book-fields',
  templateUrl: './cash-book-fields.component.html',
  styleUrls: ['./cash-book-fields.component.scss']
})
export class CashBookFieldsComponent implements OnInit {

  currencyList = CURRENCY_LIST;

  @Input() horizontalFields: boolean;

  @Input() formGroup: FormGroup;

  constructor() {
  }

  ngOnInit() {
  }

}
