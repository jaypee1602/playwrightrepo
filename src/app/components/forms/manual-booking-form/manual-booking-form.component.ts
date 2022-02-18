import { takeWhile } from 'rxjs/operators';
import Debounce from 'debounce-decorator';
import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { JournalEntry, Account, CostCenter, NodeTypeIds, JournalEntrySourceType } from '@app/core/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/constants';
import { FormService, UtilsService, AccountService } from '@app/core/services';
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
  readonly MANUAL_BOOKING_SOURCE_TYPE = JournalEntrySourceType.MANUAL_BOOKING;

  minDate: Date;

  maxDate: Date;

  isDetailsVisible = false;

  taxQuotaApplicable = false;

  taxQuotaPercentage: number = null;

  useStoredJournalEntry = false;

  ignoreJournalEntryOnce = false;

  summ = {
    netto: 0,
    ust: 0,
  };

  currencyList = CURRENCY_LIST;

  bookingFormGroup: FormGroup;

  accountingFormGroup: FormGroup;

  preliminaryVatReturnDateFormGroup: FormGroup;

  currentJournalEntry: JournalEntry;

  initJournalEntry: JournalEntry;

  accounts: Account[] = [];

  allAccounts: Account[] = [];

  @Input() isRefObjectTypePerson: boolean;

  @Input() selectedRefObjectType: NodeTypeIds = null;

  private _refObjectId: number = null;

  @Input()
  get refObjectId(): number {
    return this._refObjectId;
  }

  set refObjectId(value: number) {
    this._refObjectId = value;
    this.getBookingAccounts(value);
  }

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.setDefaultValues();
    }
    this.accounts = [...this.accounts]; // clear filtered accounts
    this.currentJournalEntry = journalEntry;
    this.initJournalEntry = journalEntry;
    this.ignoreJournalEntryOnce = !!journalEntry;
    this.setJournalEntry(journalEntry);
  }

  @Output() upsertJournalEntry = new EventEmitter<JournalEntry>();

  @Output() resetForm = new EventEmitter();

  constructor(
    private formService: FormService,
    private utilsService: UtilsService,
    public accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.createInitialForm();
    this.bookingFormGroup.valueChanges.pipe(untilDestroyed(this)).subscribe((value) => {
      const { netto, taxBookingAccountId, ust } = value;
      const taxAccountGroup = this.accountService.getTaxAccountGroupById(taxBookingAccountId);
      if (netto) {
        this.summ = {
          netto,
          ust: ust || netto * (taxAccountGroup ? taxAccountGroup.value : 0),
        };
      }
      this.makeCurrentJournalEntry();
    });

    this.bookingFormGroup
      .get('taxBookingAccountId')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe(() => this.makeCurrentJournalEntry());
  }

  private createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankDetailsForm(this.MANUAL_BOOKING_SOURCE_TYPE, true);
    this.setDefaultValues();
    this.accountingFormGroup = this.bookingFormGroup.controls.accounting as FormGroup;
    this.preliminaryVatReturnDateFormGroup = this.bookingFormGroup.controls
      .preliminaryVatReturnDate as FormGroup;
    this.preliminaryVatReturnDateFormGroup.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.checkTaxQuotaApplicability();
    });
    this.checkTaxQuotaApplicability();
  }

  private getBookingAccounts(id) {
    this.accountService
      .getBookingAccounts(id)
      .pipe(
        takeWhile(() => id === this._refObjectId),
        untilDestroyed(this),
      )
      .subscribe(async (accounts) => {
        this.accounts = [...accounts];
        const taxAccounts = await this.accountService.getTaxAccounts();
        this.allAccounts = [...this.accounts, ...taxAccounts];
      });
  }

  private checkTaxQuotaApplicability() {
    if (this.isRefObjectTypePerson) {
      this.taxQuotaApplicable = false;
      return;
    }
    const preliminaryVatReturnDate = this.preliminaryVatReturnDateFormGroup.getRawValue();
    this.taxQuotaPercentage = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.refObjectId,
      preliminaryVatReturnDate,
    );
    this.taxQuotaApplicable = this.taxQuotaPercentage !== null;
  }

  onResetForm(): void {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.setDefaultValues();
      this.summ = { netto: 0, ust: 0 };
      this.checkTaxBookingAccountIdState();
    }
    this.resetForm.emit();
    this.clearDates();
    this.currentJournalEntry = null;
    this.useStoredJournalEntry = false;
    this.isDetailsVisible = false;
    this.accounts = [...this.accounts];
  }

  private setDefaultValues() {
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup.controls.accounting);
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
  }

  changeBookingDate(value: Date): void {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.bookingFormGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  changeTaxRate(taxBookingAccountId: string | number): void {
    this.formService.changeBookingTaxRate(taxBookingAccountId, this.bookingFormGroup);
  }

  changeNetto(netto: number): void {
    this.formService.changeBookingNetto(netto, this.bookingFormGroup);
  }

  changeTaxQuota(shouldApplyTaxQuota: boolean): void {
    this.formService.changeBookingTaxQuota(
      shouldApplyTaxQuota,
      this.bookingFormGroup,
      this.taxQuotaPercentage,
    );
  }

  handleJournalEntryChange(journalEntry: JournalEntry): void {
    this.currentJournalEntry = journalEntry;
    this.useStoredJournalEntry = true;
  }

  @Debounce(5)
  private makeCurrentJournalEntry() {
    if (!this.ignoreJournalEntryOnce) {
      this.currentJournalEntry = this.formService
        .getAccountingData(this.bookingFormGroup.value, this.MANUAL_BOOKING_SOURCE_TYPE, this.refObjectId)
        .pop();
    }
    // telling submit handler to use newly created journal entry instead of stored one
    this.useStoredJournalEntry = false;
    this.ignoreJournalEntryOnce = false;
  }

  onUpsertJournalEntry(): void {
    if (!this.useStoredJournalEntry) {
      this.makeCurrentJournalEntry();
    }
    this.upsertJournalEntry.emit(this.currentJournalEntry);

    this.onResetForm();
  }

  setJournalEntry(journalEntry: JournalEntry): void {
    if (!this.bookingFormGroup || !journalEntry) {
      return;
    }
    const newJournalEntry = this.formService.setJournalEntry(journalEntry);
    this.bookingFormGroup.patchValue(newJournalEntry);
    this.bookingFormGroup.controls.accounting.patchValue(newJournalEntry);
    this.minDate = this.utilsService.dateStringToObject(journalEntry.serviceDateStart);
    this.maxDate = this.utilsService.dateStringToObject(journalEntry.serviceDateEnd);
  }

  clearDates(): void {
    this.minDate = null;
    this.maxDate = null;
  }

  checkTaxBookingAccountIdState(): void {
    const isTaxBookingAccountIdDisabled = this.bookingFormGroup.get('taxBookingAccountId').disabled;
    if (isTaxBookingAccountIdDisabled) {
      this.bookingFormGroup.get('taxBookingAccountId').enable();
    }
  }

  onServiceDateStartChange(date: Date): void {
    this.minDate = date;
    this.prefillPreliminaryVatReturnDateByServiceDate(this.utilsService.dateToISOString(date));
  }

  private prefillPreliminaryVatReturnDateByServiceDate(serviceDateStart: string): void {
    const preliminaryVatReturnDate = this.initJournalEntry?.preliminaryVatReturnDate;
    if (!preliminaryVatReturnDate && serviceDateStart) {
      const newPreliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(serviceDateStart);
      this.preliminaryVatReturnDateFormGroup.patchValue(newPreliminaryVatReturnDate);
    }
  }
}
