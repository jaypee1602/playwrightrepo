import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-payment-fields',
  templateUrl: './payment-fields.component.html',
  styleUrls: ['./payment-fields.component.scss']
})
export class PaymentFieldsComponent implements OnInit {

  errorMsg = 'A payment with that name already exists';

  @Input() public isNameExist: boolean;

  @Input() formGroup: FormGroup;

  constructor() {
  }

  ngOnInit() {
  }

  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

}
