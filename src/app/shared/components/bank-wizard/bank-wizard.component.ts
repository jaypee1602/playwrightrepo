import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActionItem } from '@app/shared/models/actionItems.model';
import { BankUpdateWizardService } from '@app/shared/services/local/bank-update-wizard.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'do-bank-wizard',
  templateUrl: './bank-wizard.component.html',
  styleUrls: ['./bank-wizard.component.scss'],
  standalone: true,
  imports: [CommonModule, TranslateModule],
})
export class BankWizardComponent {
  public isBankUpdateProcessing$ = this.bankUpdateWizardService.isBankUpdateProcessing$;

  get selectedActionItemName(): string {
    return this.bankUpdateWizardService.getSelectedActionItem()?.bankConnectionName || '';
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ActionItem,
    private bankUpdateWizardService: BankUpdateWizardService,
  ) {}

  public closeModal(): void {
    this.bankUpdateWizardService.safeCloseBankUpdateWizard();
  }

  public renewBankAccount(): void {
    this.bankUpdateWizardService.triggerBankLogin();
  }
}
