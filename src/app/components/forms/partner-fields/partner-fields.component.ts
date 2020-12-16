import {Component, Input, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss']
})
export class PartnerFieldsComponent implements OnInit {

  _formGroup: FormGroup;
  errorMsg = 'A partner with that company name already exists';


  @Input() public isNameExist: boolean;

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
    this.setPreferredIban(formGroup);
  }

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  get formBankConnections() {
    return this._formGroup.get('bankConnections') as FormArray;
  }

  get formPreferredIban() {
    return this._formGroup.get('preferredIban') as FormControl;
  }

  get bankConnectionFormItem() {
    return this.fb.group({
      iban: [null],
      aliasName: [null]
    });
  }

  setPreferredIban(formGroup) {
    if (formGroup && formGroup.controls.bankConnections) {
      this.formBankConnections.valueChanges
        .pipe(untilDestroyed(this))
        .subscribe(connections => {
          if (!this.checkConnections(connections)) {
            this.formPreferredIban.patchValue(null);
          }
          if (connections.length === 1) {
            const iban = connections[0].iban;
            this.formPreferredIban.patchValue(iban);
          }
        });
    }
  }

  filterConnections(connections) {
    return connections.filter(item => item.iban);
  }

  checkConnections(connections) {
    return (this.filterConnections(connections).length > 1) ||
      this.formPreferredIban.value && this.filterConnections(connections).length !== 1;
  }

  addIbanFormItem() {
    this.formBankConnections.push(this.bankConnectionFormItem);
  }

  removeIbanFormItem(index) {
    this.formBankConnections.removeAt(index);
  }

}
