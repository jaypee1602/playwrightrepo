import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {RefObject} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'do-payment-method-select-container',
  templateUrl: './payment-method-select.container.html'
})
export class PaymentMethodSelectContainer implements OnInit {

  paymentMethods = [
    {
      id: 1,
      name: 'Visa and MasterCard cards'
    },
    {
      id: 2,
      name: 'Maestro cards'
    },
    {
      id: 3,
      name: 'PayPal'
    },
    {
      id: 4,
      name: 'American Express cards'
    },
    {
      id: 5,
      name: 'Bank transfer'
    }
  ];

  _formGroup: FormGroup;

  @Input() selectedId: number;

  @Input() disabled: boolean;

  @Output() onSelectPaymentMethod = new EventEmitter<RefObject>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  constructor(
    private fb: FormBuilder
  ) {
    this._formGroup = this.fb.group({
      paymentMethodId: ['']
    });
  }

  ngOnInit() {
  }

}
