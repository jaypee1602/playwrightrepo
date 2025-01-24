import { takeWhile } from 'rxjs/operators';
import Debounce from 'debounce-decorator';
import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { JournalEntry, Account, CostCenter, NodeTypeIds, JournalEntrySourceType } from '@app/shared/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { CURRENCY_LIST, DATE_FORMATS } from '@app/shared/constants';
import {
  FormService,
  UtilsService,
  AccountService,
  LocalStoreService,
  RefObjectService,
} from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { STORED_LANGUAGE } from '@app/shared/constants/store.constants';
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';

const storeService = new LocalStoreService();
const appLang = storeService.getPersisted(STORED_LANGUAGE);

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
    { provide: MAT_DATE_LOCALE, useValue: appLang },
  ],
})
export class ManualBookingFormComponent implements OnInit {
  readonly MANUAL_BOOKING_SOURCE_TYPE = JournalEntrySourceType.MANUAL_BOOKING;

  minDate: Date;

  maxDate: Date;

  useStoredJournalEntry = false;

  ignoreJournalEntryOnce = false;

  currencyList = CURRENCY_LIST;

  bookingFormGroup: FormGroup;

  accountingFormGroup: FormGroup;

  preliminaryVatReturnDateFormGroup: FormGroup;

  currentJournalEntry: JournalEntry;

  initJournalEntry: JournalEntry;

  accounts: Account[] = [];

  @Input() isRefObjectTypePerson: boolean;

  @Input() selectedRefObjectType: NodeTypeIds = null;

  private _refObjectId: number = null;

  public refObjectType: string;

  @Input()
  get refObjectId(): number {
    return this._refObjectId;
  }

  set refObjectId(value: number) {
    this._refObjectId = value;
    this.refObjectType = this.refObjService.getRefObjectType(value);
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
    private bookingAccountService: BookingAccountService,
    private refObjService: RefObjectService,
    protected accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.createInitialForm();
    this.bookingFormGroup.valueChanges.pipe(untilDestroyed(this)).subscribe((value) => {
      this.makeCurrentJournalEntry();
    });
  }

  private createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankDetailsForm(this.MANUAL_BOOKING_SOURCE_TYPE, true);
    this.setDefaultValues();
    this.accountingFormGroup = this.bookingFormGroup.controls.accounting as FormGroup;
    this.preliminaryVatReturnDateFormGroup = this.bookingFormGroup.controls
      .preliminaryVatReturnDate as FormGroup;
  }

  private getBookingAccounts(id) {
    this.bookingAccountService
      .getAccountsForUnit(id)
      .pipe(
        takeWhile(() => id === this._refObjectId),
        untilDestroyed(this),
      )
      .subscribe((accounts) => {
        this.accounts = [...accounts.filter((item) => item.isBookable)];
      });
  }

  onResetForm(): void {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.setDefaultValues();
    }
    this.resetForm.emit();
    this.clearDates();
    this.currentJournalEntry = null;
    this.useStoredJournalEntry = false;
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

  onServiceDateStartChange(date: Date): void {
    this.minDate = date;
    if (!this.bookingFormGroup.get('serviceDateEnd').value) {
      this.onChangeUstVaDates(date);
    }
  }

  onServiceDateEndChange(date: Date): void {
    this.maxDate = date;
    this.onChangeUstVaDates(date);
  }

  public onChangeUstVaDates(date: Date) {
    this.formService.prefillPreliminaryVatReturnDateByServiceDate(
      this.utilsService.dateToISOString(date),
      this.initJournalEntry?.preliminaryVatReturnDate,
      this.preliminaryVatReturnDateFormGroup,
    );
  }
}
