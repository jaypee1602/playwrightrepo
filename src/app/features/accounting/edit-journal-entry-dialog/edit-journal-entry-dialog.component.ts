import {
  Component,
  EventEmitter,
  Inject,
  Optional,
  Output,
} from '@angular/core';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import {
  FormService,
  UtilsService,
  RefObjectService,
} from '@app/core/services';
import { Observable } from 'rxjs';
import {
  Account,
  CostCenter,
  JournalEntry,
  NodeTypeIds,
  JournalEntryStatus,
  JournalEntrySourceType,
} from '@app/core/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { AccountService } from '../../../core/services/accounts.service';

declare interface DialogData {
  taxAccounts$: Observable<Account[]>;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  journalEntry: JournalEntry;
  refObjectId: number;
}

@UntilDestroy()
@Component({
  selector: 'do-edit-journal-entry-dialog',
  templateUrl: './edit-journal-entry-dialog.component.html',
  styleUrls: ['./edit-journal-entry-dialog.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class EditJournalEntryDialogComponent {
  bookingFormGroup: FormGroup;

  journalEntryStatus = JournalEntryStatus;

  targetAccountIsDisabled = false;

  minDate: Date | string;

  maxDate: Date | string;

  taxAccounts: Account[] = [];

  bookingAccounts$: Observable<Account[]>;

  summ = {
    netto: 0,
    ust: 0,
  };

  currencyList = CURRENCY_LIST;

  isRefObjectTypePerson = false;

  @Output() onUpdateJournalEntry = new EventEmitter<JournalEntry>();

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: DialogData,
    private formService: FormService,
    private utilsService: UtilsService,
    private refObjectService: RefObjectService,
    public accountService: AccountService,
  ) {
    this.createInitialForm();
    this.calculateSum();
    if (dialogData) {
      this.subscribeToAccounts();
      this.setJournalEntry(dialogData.journalEntry);
    }
  }

  createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankBookingForm();
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
  }

  private async subscribeToAccounts() {
    this.bookingAccounts$ = this.accountService.getBookingAccounts(
      this.dialogData.refObjectId,
    );
    this.taxAccounts = await this.accountService.getTaxAccounts();
  }

  calculateSum() {
    this.bookingFormGroup.valueChanges
      .pipe(untilDestroyed(this))
      .subscribe((value) => {
        const { netto, taxBookingAccountId, ustAmount } = value;
        const account =
          this.taxAccounts &&
          this.taxAccounts.find(
            (taxAccount) => taxAccount.id === taxBookingAccountId,
          );
        if (netto) {
          this.summ = {
            netto,
            ust: ustAmount || netto * (account ? account.value : 0),
          };
        }
      });

    this.bookingFormGroup
      .get('taxBookingAccountId')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.checkUstAmountState(value);
      });
  }

  changeBookingDate(value) {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.bookingFormGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  changeTaxRate(taxBookingAccountId) {
    this.formService.changeManualBookingTaxRate(
      taxBookingAccountId,
      this.taxAccounts,
      this.bookingFormGroup,
    );
  }

  changeNetto(netto) {
    this.formService.changeManualBookingNetto(
      netto,
      this.taxAccounts,
      this.bookingFormGroup,
    );
  }

  checkUstAmountState(taxBookingAccountId) {
    this.formService.checkManualBookingUstAmountState(
      taxBookingAccountId,
      this.bookingFormGroup,
    );
  }

  updateJournalEntry() {
    const journalEntry = this.formService.getJournalEntry(
      this.bookingFormGroup,
      this.summ.ust,
    );
    journalEntry.refObjectId = this.dialogData.journalEntry.refObjectId;
    this.onUpdateJournalEntry.emit(journalEntry);
  }

  private detectJournalEntryEditableFields(je: JournalEntry, form: FormGroup) {
    if (je.sourceType !== JournalEntrySourceType.MANUAL_BOOKING) {
      form.controls.gegenKonto.disable();
    }

    if (je.status === this.journalEntryStatus.APPROVED) {
      form.disable();
      form.controls.konto.enable();
      form.controls.netto.enable();
      form.controls.taxBookingAccountId.enable();
      form.controls.ustAmount.enable();
    } else if (je.sourceType === JournalEntrySourceType.MATCHING) {
      form.disable();
      form.controls.konto.enable();
    }
  }

  setJournalEntry(journalEntry) {
    if (!this.bookingFormGroup || !journalEntry) {
      return;
    }
    this.isRefObjectTypePerson =
      this.refObjectService.getRefObjectType(journalEntry.refObjectId) ===
      NodeTypeIds.RefPerson;
    const newJournalEntry = this.formService.setJournalEntry(
      journalEntry,
      this.taxAccounts,
    );
    this.bookingFormGroup.patchValue(newJournalEntry);

    this.detectJournalEntryEditableFields(journalEntry, this.bookingFormGroup);
    this.minDate = this.utilsService.dateStringToObject(
      journalEntry.serviceDateStart,
    );
    this.maxDate = this.utilsService.dateStringToObject(
      journalEntry.serviceDateEnd,
    );
  }
}
