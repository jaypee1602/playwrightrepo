import { Component, Input } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { BankAccount } from '@app/shared/models';

@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss'],
})
export class PartnerFieldsComponent {
  _formGroup: FormGroup;

  @Input() isNameExist: boolean;

  @Input() onlyIban = true;

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  constructor(private fb: FormBuilder) {}

  get formBankConnections(): FormArray {
    return this._formGroup.get('bankConnections') as FormArray;
  }

  get formPreferredIban(): FormControl {
    return this._formGroup.get('preferredIban') as FormControl;
  }

  get bankConnectionFormItem(): FormGroup {
    return this.fb.group({
      iban: [null],
      aliasName: [null],
    });
  }

  filterConnections(connections: BankAccount[]): BankAccount[] {
    return connections.filter((item) => item.iban);
  }

  checkConnections(connections: BankAccount[]): boolean {
    return (
      this.filterConnections(connections).length > 1 ||
      (this.formPreferredIban.value && this.filterConnections(connections).length !== 1)
    );
  }

  addIbanFormItem(): void {
    this.formBankConnections.push(this.bankConnectionFormItem);
  }

  removeIbanFormItem(index: number): void {
    this.formBankConnections.removeAt(index);
  }
}
