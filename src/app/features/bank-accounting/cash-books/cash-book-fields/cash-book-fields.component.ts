import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-cash-book-fields',
  templateUrl: './cash-book-fields.component.html',
  styleUrls: ['./cash-book-fields.component.scss']
})
export class CashBookFieldsComponent implements OnInit {

  currencyList = [
    {value: 'EUR', name: 'EUR'},
    {value: 'USD', name: 'USD'}
  ];

  @Input() horizontalFields: boolean;

  @Input() formGroup: FormGroup;

  constructor() {
  }

  ngOnInit() {
  }

}
