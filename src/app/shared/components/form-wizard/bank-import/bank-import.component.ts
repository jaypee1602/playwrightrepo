import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import {
  STORED_WIZARD_BANKS_AMOUNT,
  STORED_WIZARD_BANK_IMPORTING,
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

  constructor(public formWizardService: FormWizardService) {}

  ngOnInit(): void {
    if (this.formWizardService.getBankImportingState()) {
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
      if (this.bankImportStep === this.bankImportSteps.importing && !importing) {
        setTimeout(() => {
          this.onBankImportIsFinished();
        }, 1000);
      }
    });
  }

  private bankImportFailed(): void {
    this.setBankImportingStateInStore(false);
    this.banksAreImporting.emit(false);
    this.bankImportStep = BankImportSteps.failed;
  }

  private onBankImportIsFinished(): void {
    this.setBankImportingStateInStore(false);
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
    this.setBankImprtingStepState();
    this.setBankImportingStateInStore();
  }

  private setBankImprtingStepState(): void {
    this.banksAreImporting.emit(true);
    this.bankImportStep = this.bankImportSteps.importing;
  }

  private setBankImportingStateInStore(state = true): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_BANK_IMPORTING, state);
  }
}
