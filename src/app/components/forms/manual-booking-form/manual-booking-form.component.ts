import Debounce from 'debounce-decorator';
import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { JournalEntry, Account, CostCenter } from '@app/core/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/constants';
import { FormService, UtilsService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-manual-booking-form',
  templateUrl: './manual-booking-form.component.html',
  styleUrls: ['./manual-booking-form.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class ManualBookingFormComponent implements OnInit {
  minDate: Date;

  maxDate: Date;

  isDetailsVisible = false;

  useStoredJournalEntry = false;

  ignoreJournalEntryOnce = false;

  summ = {
    netto: 0,
    ust: 0,
  };

  currencyList = CURRENCY_LIST;

  bookingFormGroup: FormGroup;

  currentJournalEntry: JournalEntry;

  @Input() accounts: Account[] = [];

  @Input() taxAccounts: Account[];

  @Input() isLoading = false;

  @Input() isRefObjectTypePerson: boolean;

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
    }
    this.accounts = [...this.accounts]; // clear filtered accounts
    this.currentJournalEntry = journalEntry;
    this.ignoreJournalEntryOnce = true;
    this.setJournalEntry(journalEntry);
  }

  @Output() onUpsertJournalEntry = new EventEmitter<JournalEntry>();

  @Output() onResetForm = new EventEmitter();

  constructor(
    private fb: FormBuilder,
    private formService: FormService,
    private utilsService: UtilsService,
  ) {}

  ngOnInit() {
    this.createInitialForm();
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
        this.makeCurrentJournalEntry();
      });

    this.bookingFormGroup
      .get('taxBookingAccountId')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.checkUstAmountState(value);
        this.makeCurrentJournalEntry();
      });
  }

  private createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankBookingForm();
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
  }

  resetForm() {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
      this.summ = { netto: 0, ust: 0 };
    }
    this.onResetForm.emit();
    this.clearDates();
    this.currentJournalEntry = null;
    this.useStoredJournalEntry = false;
    this.isDetailsVisible = false;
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

  handleJournalEntryChange(journalEntry: JournalEntry) {
    this.currentJournalEntry = journalEntry;
    this.useStoredJournalEntry = true;
  }

  @Debounce(5)
  private makeCurrentJournalEntry() {
    if (!this.ignoreJournalEntryOnce) {
      this.currentJournalEntry = this.formService.getJournalEntry(
        this.bookingFormGroup,
        this.summ.ust,
      );
    }
    // telling submit handler to use newly created journal entry instead of stored one
    this.useStoredJournalEntry = false;
    this.ignoreJournalEntryOnce = false;
  }

  upsertJournalEntry() {
    if (!this.useStoredJournalEntry) {
      this.makeCurrentJournalEntry();
    }
    this.onUpsertJournalEntry.emit(this.currentJournalEntry);

    this.resetForm();
  }

  setJournalEntry(journalEntry) {
    if (!this.bookingFormGroup || !journalEntry) {
      return;
    }
    const newJournalEntry = this.formService.setJournalEntry(
      journalEntry,
      this.taxAccounts,
    );
    this.bookingFormGroup.patchValue(newJournalEntry);
    this.minDate = this.utilsService.dateStringToObject(
      journalEntry.serviceDateStart,
    );
    this.maxDate = this.utilsService.dateStringToObject(
      journalEntry.serviceDateEnd,
    );
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }
}
