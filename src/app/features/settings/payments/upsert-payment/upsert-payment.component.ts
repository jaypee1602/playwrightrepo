import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-upsert-payment',
  templateUrl: './upsert-payment.component.html',
  styleUrls: ['./upsert-payment.component.scss']
})
export class UpsertPaymentComponent implements OnInit {

  isNameExist = false;
  formGroup: FormGroup;

  @Input() set payment(payment: any) {
    this.formGroup.reset();
    if (payment) {
      this.formGroup.patchValue(payment);
      this.formGroup.controls.iban.disable();
      this.formGroup.controls.accountType.disable();
    }
  }

  @Output() onUpsertPayment = new EventEmitter<any>();
  @Output() onResetForm = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      accountType: [''],
      accountNumber: ['', Validators.required],
      iban: ['']
    });
  }

  ngOnInit() {
  }

  upsertPayment() {
    this.onUpsertPayment.emit(this.formGroup.value);
  }

  resetForm() {
    this.formGroup.reset();
    this.formGroup.controls.iban.enable();
    this.onResetForm.emit();
  }

  isPaymentNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }

}
