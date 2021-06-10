import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { FormService, UtilsService, RefObjectService, AccountService } from '@app/core/services';
import { Observable } from 'rxjs';
import {
  Account,
  CostCenter,
  JournalEntry,
  NodeTypeIds,
  JournalEntryStatus,
  JournalEntrySourceType,
  InformationUnit,
} from '@app/core/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Categories } from '../../../core/models/category.model';

declare interface DialogData {
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  journalEntry: JournalEntry;
  infoUnit?: InformationUnit;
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

  accountingFormGroup: FormGroup;

  journalEntryStatus = JournalEntryStatus;

  targetAccountIsDisabled = false;

  initialFormState: any;

  minDate: Date | string;

  maxDate: Date | string;

  taxAccounts: Account[] = [];

  bookingAccounts$: Observable<Account[]>;

  summ = {
    netto: 0,
    ust: 0,
  };

  currencyList = CURRENCY_LIST;

  refObjectType: string;

  isRefObjectTypePerson = false;

  taxQuoteApplicable = false;

  taxQuotePercentage: number = null;

  @Output() updateJournalEntry = new EventEmitter<JournalEntry>();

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
      this.subscribeToAccounts(dialogData);
    }
  }

  createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankDetailsForm(
      this.dialogData?.journalEntry?.sourceType,
      true,
    );
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
    this.accountingFormGroup = this.bookingFormGroup.controls.accounting as FormGroup;
  }

  private async subscribeToAccounts(dialogData) {
    this.bookingAccounts$ = this.accountService.getBookingAccounts(this.dialogData.refObjectId);
    this.setJournalEntry(dialogData.journalEntry);
  }

  calculateSum() {
    this.bookingFormGroup.valueChanges.pipe(untilDestroyed(this)).subscribe((value) => {
      const { netto, taxBookingAccountId, ust } = value;
      const account = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
      if (netto) {
        this.summ = {
          netto,
          ust: ust || netto * (account ? account.value : 0),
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
    this.formService.changeBookingTaxRate(taxBookingAccountId, this.bookingFormGroup);
  }

  changeNetto(netto) {
    this.formService.changeBookingNetto(netto, this.bookingFormGroup);
  }

  checkUstAmountState(taxBookingAccountId) {
    this.formService.checkBookingUstAmountState(taxBookingAccountId, this.bookingFormGroup);
  }

  onUpdateJournalEntry() {
    const [journalEntry] = this.formService.getAccountingData(
      {
        // we need to extend the initial form state to have disabled fields value
        ...this.initialFormState,
        ...this.bookingFormGroup.value,
      },
      this.dialogData?.journalEntry?.sourceType,
      this.dialogData?.journalEntry?.refObjectId,
    );
    this.updateJournalEntry.emit(journalEntry);
  }

  private detectJournalEntryEditableFields(je: JournalEntry, form: FormGroup) {
    if (je.sourceType !== JournalEntrySourceType.MANUAL_BOOKING) {
      const category = this.dialogData.infoUnit?.category;
      const isReversed = category === Categories.DEBIT_CONTRACT || category === Categories.OUTGOING_INVOICE;

      form.controls[isReversed ? 'konto' : 'gegenKonto'].disable();
    }

    if (je.status === this.journalEntryStatus.APPROVED) {
      form.disable();
      form.controls.konto.enable();
      form.controls.netto.enable();
      form.controls.taxBookingAccountId.enable();
      form.controls.ust.enable();
    } else if (je.sourceType === JournalEntrySourceType.MATCHING) {
      form.disable();
      form.controls.konto.enable();
    }
  }

  private setJournalEntry(journalEntry) {
    if (!this.bookingFormGroup || !journalEntry) {
      return;
    }
    this.refObjectType = this.refObjectService.getRefObjectType(journalEntry.refObjectId);
    this.isRefObjectTypePerson = this.refObjectType === NodeTypeIds.RefPerson;
    const newJournalEntry = this.formService.setJournalEntry(journalEntry);
    this.bookingFormGroup.patchValue(newJournalEntry);
    this.bookingFormGroup.controls.accounting.patchValue(newJournalEntry);
    this.initialFormState = this.bookingFormGroup.value;

    this.detectJournalEntryEditableFields(journalEntry, this.bookingFormGroup);
    this.minDate = this.utilsService.dateStringToObject(journalEntry.serviceDateStart);
    this.maxDate = this.utilsService.dateStringToObject(journalEntry.serviceDateEnd);
    this.checkTaxQuoteApplicability();
    this.bookingFormGroup.controls.preliminaryVatReturnDate.valueChanges
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.checkTaxQuoteApplicability();
      });
  }

  checkTaxQuoteApplicability() {
    if (this.isRefObjectTypePerson) {
      this.taxQuoteApplicable = false;
      return;
    }
    const { preliminaryVatReturnDate } = this.bookingFormGroup.getRawValue();
    this.taxQuotePercentage = this.formService.getCurrentTaxQuoteByPreliminaryObject(
      this.dialogData.refObjectId,
      preliminaryVatReturnDate,
    );
    this.taxQuoteApplicable = this.taxQuotePercentage !== null;
  }
}
