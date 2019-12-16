import {Component, EventEmitter, Inject, OnInit, Optional, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA} from '@angular/material';
import {CashBook, PaymentAccount} from '@app/core/models';

@Component({
  selector: 'do-edit-account-dialog',
  templateUrl: './edit-account-dialog.component.html'
})
export class EditAccountDialogComponent implements OnInit {

  formGroup: FormGroup;
  isNameExist = false;

  @Output() onUpdatePayment = new EventEmitter<any>();

  constructor(
    private fb: FormBuilder,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: PaymentAccount | CashBook
  ) {
    this.formGroup = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      accountType: [''],
      accountNumber: ['', Validators.required],
      iban: ['']
    });
    this.setPayment(data);
  }

  ngOnInit() {
  }

  setPayment(payment) {
    this.formGroup.patchValue(payment);
    this.formGroup.controls.iban.disable();
    this.formGroup.controls.accountType.disable();
  }

  updatePayment() {
    this.onUpdatePayment.emit(this.formGroup.value);
  }

  isPaymentNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }

}
