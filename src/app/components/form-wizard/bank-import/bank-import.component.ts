import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormWizardService } from '@app/components/form-wizard/form-wizard.service';
import { STORED_WIZARD_BANKS_AMOUNT, STORED_WIZARD_BANK_IMPORTING } from '@app/constants/store.constants';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { UntilDestroy } from '@ngneat/until-destroy';

enum BankImportSteps {
  initial = 1,
  importing,
}

@UntilDestroy()
@Component({
  selector: 'do-bank-import',
  templateUrl: './bank-import.component.html',
  styleUrls: ['./bank-import.component.scss'],
})
export class BankImportComponent implements OnInit {
  @Output() banksAreImporting = new EventEmitter<boolean>();

  @Output() isAvailableBanks = new EventEmitter<boolean>();

  @Input() set _paymentAccounts(paymentAccounts) {
    if (
      this.formWizardService.getBankImportingState() &&
      +this.formWizardService.getBanksSavedAmount() !== paymentAccounts.length
    ) {
      setTimeout(() => {
        this.setBankImportingStateInStore(false);
        this.isAvailableBanks.emit(true);
        this.banksAreImporting.emit(false);
        this.bankImportStep = BankImportSteps.initial;
        this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_BANKS_AMOUNT, paymentAccounts.length);
      }, 1000);
    }
  }

  public readonly bankImportSteps = BankImportSteps;

  public readonly messageTypes = MessageTypes;

  public bankImportStep = BankImportSteps.initial;

  constructor(public formWizardService: FormWizardService) {}

  ngOnInit(): void {
    if (this.formWizardService.getBankImportingState()) {
      this.setBankImprtingStepState();
    }
  }

  public onBankImport(): void {
    this.setBankImprtingStepState();
    this.setBankImportingStateInStore();
  }

  private setBankImprtingStepState(): void {
    this.banksAreImporting.emit(true);
    this.bankImportStep = this.bankImportSteps.importing;
  }

  private setBankImportingStateInStore(state = true): void {
    // სადღაც უნდა დაისეტოს ამისი ფოლსი....
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_BANK_IMPORTING, state);
  }
}
