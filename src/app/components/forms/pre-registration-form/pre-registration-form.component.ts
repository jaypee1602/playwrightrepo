import {Component, EventEmitter, Input, Output, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Category, RefObject} from '@app/core/models';

@Component({
  selector: 'do-pre-registration-form',
  templateUrl: './pre-registration-form.component.html',
  styleUrls: ['./pre-registration-form.component.scss']
})
export class PreRegistrationFormComponent implements OnInit {

  paid = false;

  @Input()
  public formGroup: FormGroup;

  @Output() onChangeCost1 = new EventEmitter<any>();
  @Output() onChangeCost2 = new EventEmitter<any>();
  @Output() onChangeCategory = new EventEmitter<Category>();
  @Output() onChangeSubCategory = new EventEmitter<Category>();

  // onRefObjSelect(refObj) {
  //   this.formGroup.controls.refObjectId.setValue(refObj.id);
  // }


  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  constructor() {
  }

  ngOnInit() {
  }

}
