import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActionItem } from '@app/shared/models/actionItems.model';
import { BankUpdateWizardService } from '@app/shared/services/local/bank-update-wizard.service';
import { SharedModule } from '@app/shared/shared.module';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-bank-wizard',
  templateUrl: './bank-wizard.component.html',
  styleUrls: ['./bank-wizard.component.scss'],
  standalone: true,
  imports: [SharedModule],
})
export class BankWizardComponent {
  public isBankUpdateProcessing$ = this.bankUpdateWizardService.isBankUpdateProcessing$;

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
