import {Component, EventEmitter, Input, Output, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Category, RefObject} from '@app/core/models';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  styleUrls: ['./pre-registration-form.component.scss']
})
export class PreRegistrationFormComponent implements OnInit {

  @Input() formGroup: FormGroup;

  @Output() onChangeCost1 = new EventEmitter<any>();
  @Output() onChangeCost2 = new EventEmitter<any>();
  @Output() onChangeCategory = new EventEmitter<Category>();
  @Output() onChangeSubCategory = new EventEmitter<Category>();
  @Output() onSelectRefObject = new EventEmitter<RefObject>();


  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  constructor() {
  }

  ngOnInit() {
  }

  onSelectPaymentMethod(method) {
    if (method) {
      this.setValue('paymentMethodId', method.id);
    }
  }

  selectRefObject(refObject) {
    if (refObject) {
      this.setValue('refObjectId', refObject.id);
      this.onSelectRefObject.emit(refObject);
    }
  }

}
