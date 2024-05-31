import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { getPaymentsAll } from '@app/store/entities/payments';
import { State, BankAccount } from '@app/shared/models';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

@UntilDestroy()
@Component({
  selector: 'do-bank-assign',
  templateUrl: './bank-assign.component.html',
  styleUrls: ['./bank-assign.component.scss'],
})
export class BankAssignComponent implements OnInit {
  @Input() bankImportButtonIsTriggered = false;

  @Output() assignBankAccounts = new EventEmitter();

  public readonly messageTypes = MessageTypes;

  public accountsForm: FormGroup;

  private paymentAccounts$ = this.store.select(getPaymentsAll);

  public filteredPaymentAccounts: BankAccount[] = [];

  public saveBankAccounts = false;

  get getSelectedAccounts(): BankAccount[] | null {
    return this.accountsForm.get('bankAccounts').value;
  }

  get bankImportNotificationState(): boolean {
    return (
      this.bankImportButtonIsTriggered ||
      (!this.bankImportButtonIsTriggered && this.filteredPaymentAccounts?.length === 0)
    );
  }

  constructor(
    public formWizardService: FormWizardService,
    private store: Store<State>,
    private formBuilder: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.accountsForm = this.formBuilder.group({
      bankAccounts: [null, Validators.required],
    });

    this.paymentAccounts$.pipe(untilDestroyed(this)).subscribe((paymentAccounts: BankAccount[]) => {
      if (this.saveBankAccounts) {
        this.saveBankAccounts = false;
        this.assignBankAccounts.emit();
      } else if (paymentAccounts?.length) {
        this.filteredPaymentAccounts = paymentAccounts?.filter((item) => !item.inUse);
        if (this.formWizardService.getRefObjectId()) {
          this.accountsForm
            .get('bankAccounts')
            .setValue(
              this.filteredPaymentAccounts.filter(
                (account) => account.refObjectId === this.formWizardService.getRefObjectId(),
              ),
            );
        }
      }
    });
  }

  public removeSelectedValue(id: number) {
    const filteredItems = this.getSelectedAccounts.slice().filter((account) => account.id !== id);
    this.accountsForm.get('bankAccounts').setValue(filteredItems);
  }
}
