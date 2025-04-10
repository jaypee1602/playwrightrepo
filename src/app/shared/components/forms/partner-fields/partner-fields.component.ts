import { Component, Input, signal, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Account, BankAccount } from '@app/shared/models';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { untilDestroyed } from '@ngneat/until-destroy';
import { BookingAccountService } from '@app/shared/services/graphql';
import { debug } from 'console';

@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss'],
})
export class PartnerFieldsComponent implements OnInit {
  _formGroup: FormGroup;
  accounts: Account[] = [];
  _isCreateNewPartner = false;

  @Input() set isCreateNewPartner(newPartner: boolean) {
    this._isCreateNewPartner = newPartner;
  }

  @Input() isNameExist: boolean;

  @Input() onlyIban = true;

  @Input() showDefaultAccount = false;

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  public isInfoUnitUpdating$ = this.infoUnitFacadeService.getInfoUnitIsUpdating();

  public hideFullForm = signal<boolean>(true);

  constructor(
    private fb: FormBuilder,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private bookingAccountService: BookingAccountService,
  ) {
    this.getBookingAccounts();
  }

  ngOnInit() {
    this.getBookingAccounts();
  }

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

  private getBookingAccounts() {
    this.bookingAccountService.getGeneralBookingAccounts().subscribe((accounts) => {
      this.accounts = [...accounts.filter((item) => item.isBookable)];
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
