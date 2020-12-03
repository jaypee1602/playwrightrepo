import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss']
})
export class PartnerFieldsComponent implements OnInit, OnDestroy {

  _formGroup: FormGroup;
  errorMsg = 'A partner with that company name already exists';

  private subscription: Subscription = new Subscription();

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
      const bankConnectionSubscription = this.formBankConnections.valueChanges.subscribe(connections => {
        if (!this.checkConnections(connections)) {
          this.formPreferredIban.patchValue(null);
        }
        if (connections.length === 1) {
          const iban = connections[0].iban;
          this.formPreferredIban.patchValue(iban);
        }
      });
      this.subscription.add(bankConnectionSubscription);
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

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
