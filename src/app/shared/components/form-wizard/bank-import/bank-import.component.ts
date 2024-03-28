import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import {
  STORED_WIZARD_BANKS_AMOUNT,
  STORED_WIZARD_BANK_IMPORTING,
  STORED_WIZARD_FAILED_BANK_IMPORT,
  STORED_WIZARD_SUCCESSFUL_BANK_IMPORT,
} from '@app/shared/constants/store.constants';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

enum BankImportSteps {
  initial = 1,
  importing,
  failed,
}

@UntilDestroy()
@Component({
  selector: 'do-bank-import',
  templateUrl: './bank-import.component.html',
  styleUrls: ['./bank-import.component.scss'],
})
export class BankImportComponent implements OnInit {
  @Output() banksAreImporting = new EventEmitter<boolean>();

  @Output() bankImportIsDone = new EventEmitter<boolean>();

  @Input() set paymentAccounts(paymentAccounts) {
    if (
      this.formWizardService.getBankImportingState() &&
      +this.formWizardService.getBanksSavedAmount() !== paymentAccounts.length
    ) {
      this.currentPaymentAccounts = paymentAccounts;
      this.formWizardService.banksAreImporting$.next(false);
    }
  }

  private currentPaymentAccounts = [];

  public readonly bankImportSteps = BankImportSteps;

  public readonly messageTypes = MessageTypes;

  public bankImportStep = BankImportSteps.initial;

  public bankImportButtonIsTriggered = false;

  get bankImportFailedState(): boolean {
    return this.formWizardService.getBankImportFailedState();
  }

  get bankImportSuccessState(): boolean {
    return this.formWizardService.getBankImportSuccessState();
  }

  constructor(public formWizardService: FormWizardService) {}

  ngOnInit(): void {
    if (this.bankImportFailedState) {
      this.setFailedBankImportStepState();
    } else if (this.bankImportSuccessState) {
      setTimeout(() => {
        this.onBankImportIsFinished();
      }, 0);
    } else if (this.formWizardService.getBankImportingState()) {
      this.setBankImprtingStepState();
    }

    this.formWizardService.bankImportFailed$.pipe(untilDestroyed(this)).subscribe((importFailed: boolean) => {
      if (this.bankImportStep === this.bankImportSteps.importing && importFailed) {
        setTimeout(() => {
          this.bankImportFailed();
        }, 1000);
      }
    });

    this.formWizardService.banksAreImporting$.pipe(untilDestroyed(this)).subscribe((importing: boolean) => {
      if (
        this.bankImportStep === this.bankImportSteps.importing &&
        !importing &&
        !this.bankImportFailedState
      ) {
        setTimeout(() => {
          this.onBankImportIsFinished();
        }, 1000);
      }
    });
  }

  private bankImportFailed(): void {
    this.setBankImportingStateInStore(false);
    this.setFailedBankImportStepState();
  }

  private onBankImportIsFinished(): void {
    this.setBankImportingStateInStore(false);
    this.setSuccessfulBankImportStateInStorage(false);
    this.bankImportIsDone.emit(true);
    this.banksAreImporting.emit(false);
    this.bankImportStep = BankImportSteps.initial;
    this.formWizardService.updateWizardDataInStorage(
      STORED_WIZARD_BANKS_AMOUNT,
      this.currentPaymentAccounts.length,
    );
  }

  public onBankImport(): void {
    this.bankImportButtonIsTriggered = true;
    this.formWizardService.banksAreImporting$.next(true);
    this.setFailedBankImportStateInStorage(false);
    this.setSuccessfulBankImportStateInStorage(false);
    this.setBankImprtingStepState();
    this.setBankImportingStateInStore();
  }

  private setBankImprtingStepState(): void {
    this.bankImportStep = this.bankImportSteps.importing;
    this.banksAreImporting.emit(true);
  }

  private setFailedBankImportStepState(): void {
    this.bankImportStep = this.bankImportSteps.failed;
    this.banksAreImporting.emit(false);
  }

  private setBankImportingStateInStore(state = true): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_BANK_IMPORTING, state);
  }

  private setFailedBankImportStateInStorage(state = true): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_FAILED_BANK_IMPORT, state);
  }

  private setSuccessfulBankImportStateInStorage(state = true): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_SUCCESSFUL_BANK_IMPORT, state);
  }
}
