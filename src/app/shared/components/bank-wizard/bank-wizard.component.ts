import { CommonModule } from '@angular/common';
import { Component, Inject, OnDestroy, signal } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActionItem } from '@app/shared/models/actionItems.model';
import { BankUpdateWizardService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'do-bank-wizard',
  templateUrl: './bank-wizard.component.html',
  styleUrls: ['./bank-wizard.component.scss'],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatProgressSpinnerModule],
})
export class BankWizardComponent implements OnDestroy {
  public isBankUpdateProcessing$ = this.bankUpdateWizardService.isBankUpdateProcessing$;

  public manuallyEnableCancelButton = signal<boolean>(true);

  get selectedActionItemName(): string {
    return this.bankUpdateWizardService.getSelectedActionItem()?.bankConnectionName || '';
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ActionItem,
    private bankUpdateWizardService: BankUpdateWizardService,
    private translateService: TranslateService,
  ) {
    this.isBankUpdateProcessing$.pipe(untilDestroyed(this)).subscribe((loading) => {
      if (loading) {
        this.enableCancelButtonAfterTimeOut();
      }
    });
  }

  public closeModal(): void {
    this.bankUpdateWizardService.safeCloseBankUpdateWizard(!this.manuallyEnableCancelButton());
  }

  public getBankUpdateDescription(): string {
    return this.translateService.instant('bankUpdateWizard.description', {
      bankAccountName:
        this.data.bankName || this.translateService.instant('tasksNotifications.bankRenewal.yourBank'),
    });
  }

  public renewBankAccount(): void {
    this.bankUpdateWizardService.triggerBankLogin();
  }

  // if some reason frontend doesn't receive information from backend, let user to close wizard
  private enableCancelButtonAfterTimeOut(): void {
    setTimeout(() => {
      this.manuallyEnableCancelButton.set(false);
    }, 10000);
  }

  ngOnDestroy(): void {
    this.bankUpdateWizardService.setBankUpdateWizardProcessingState(false);
  }
}
