import { FormService, UtilsService } from '@app/shared/services/local';
import { Component, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS, YEAR_RANGE } from '@app/shared/constants';
import { FormChangeDetectorBase } from '@app/shared/abstracts/form-change-detection-base.abstract';
import { JournalEntryAccounting, InformationUnit } from '@app/shared/models';

@Component({
  selector: 'do-details-registration-dates',
  templateUrl: './details-registration-dates.component.html',
  styleUrls: ['./details-registration-dates.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class DetailsRegistrationDatesComponent
  extends FormChangeDetectorBase<InformationUnit>
  implements OnDestroy
{
  minDate: Date;

  maxDate: Date;

  resubmissionDate: Date;

  yearRange = YEAR_RANGE;

  currencyList = [{ id: 1, name: 'EUR' }];

  private _isContract: boolean;

  @Input() public isScheduledPaymentInstance: boolean;

  @Input() set infoUnit(iu: InformationUnit) {
    if (!iu) return;
    this.setInitialValue(iu);
    this.clearDates();
    this.resetChangeDetection();
  }

  get disabled(): boolean {
    return this.isDisabled;
  }

  @Input() set disabled(value: boolean) {
    if (value) {
      this.disable();
    } else {
      this.enable();
    }
  }

  @Input() set isContract(value: boolean) {
    this._isContract = value;
    this.handleCategoryType();
    this.resetChangeDetection();
  }

  get isContract(): boolean {
    return this._isContract;
  }

  @Output() focusOut = new EventEmitter();

  @Output() changes = new EventEmitter<{
    invoiceNumber: string;
    accounting: JournalEntryAccounting;
    formStatus: boolean;
  }>();

  constructor(public formService: FormService, private utilsService: UtilsService) {
    super(formService);
  }

  public ngOnDestroy(): void {
    this.destroy();
  }

  public changeDocumentDate(value: Date): void {
    this.changeServiceDateStart(value);
  }

  public changeDueDate(value: Date): void {
    if (!this.formAccounting.value.documentDate) {
      this.formAccounting.controls.documentDate.patchValue(value);
      this.changeServiceDateStart(value);
    }
  }

  public changeTerminationDate(): void {
    this.resubmissionDate = null;
    this.formContract.controls.resubmissionDate.patchValue(null);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  public setMaxResubmissionDate(date): Date {
    if (date) {
      // max resubmissionDate = latestTerminationDate - 14 days
      const formatDate = typeof date === 'string' ? date : date.format('YYYY-MM-DD');
      const maxResubmissionDate = new Date(formatDate);
      maxResubmissionDate.setDate(maxResubmissionDate.getDate() - 14);
      return maxResubmissionDate;
    }
    return null;
  }

  public handleCategoryType(): void {
    const year = this.formAccounting.controls.preliminaryVatReturnDate.get('year');
    const month = this.formAccounting.controls.preliminaryVatReturnDate.get('month');
    if (this.isContract) {
      this.formGroup.removeControl('invoiceNumber');
      this.formGroup.addControl('contract', this.formService.getBlankContract());
      this.formGroup.addControl('notes', new FormControl(null));
      year.clearValidators();
      month.clearValidators();
    } else {
      if (!this.formGroup.get('invoiceNumber')) {
        this.formGroup.addControl('invoiceNumber', new FormControl(null));
      }
      this.formGroup.removeControl('contract');
      this.formGroup.removeControl('notes');
      year.setValidators([Validators.required]);
      month.setValidators([Validators.required]);
      if (!year.value || !month.value) {
        if (this.initialValue?.accounting.preliminaryVatReturnDate) {
          const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
            this.initialValue.accounting.preliminaryVatReturnDate,
          );
          this.formAccounting.controls.preliminaryVatReturnDate.patchValue(preliminaryVatReturnDate);
        }
      }
    }
    year.updateValueAndValidity();
    month.updateValueAndValidity();
  }

  get formAccounting(): FormGroup {
    return this.formGroup.get('accounting') as FormGroup;
  }

  get formContract(): FormGroup {
    return this.formGroup.get('contract') as FormGroup;
  }

  protected afterChanges(value: { invoiceNumber: string; accounting: JournalEntryAccounting }): void {
    this.changes.emit({
      ...value,
      accounting: value.accounting as JournalEntryAccounting,
      formStatus: this.formGroup.dirty,
    });
  }

  // abstract methods of the base class //
  public createInitialForm(): FormGroup {
    return this.formService.getBlankDetailsAccounting();
  }

  public setInitialValue(iu: InformationUnit): void {
    super.setInitialValue(iu);
    this.formAccounting.get('dueDate').clearValidators();
    this.formAccounting.patchValue({ currency: 'EUR' });
  }

  public setFormValue(iu: InformationUnit): void {
    const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
      iu.accounting.preliminaryVatReturnDate || iu.accounting.serviceDateStart,
    );
    const dueDate =
      iu.accounting?.dueDate ||
      this.formService.getDueDateFromOCR(iu?.lineItems) ||
      iu.accounting?.documentDate;
    const accounting = { ...iu.accounting, preliminaryVatReturnDate, dueDate };
    this.formGroup.patchValue({ ...iu, accounting: accounting as JournalEntryAccounting });
    // this.formAccounting.patchValue({ accounting });
    // this.storeFormHash();
  }
  // --------------------------------- //

  public disable(): void {
    super.disable();
    if (this.formContract) {
      this.formContract.disable();
    }
  }

  public enable(): void {
    super.enable();
    if (this.formContract) {
      this.formContract.enable();
    }
  }

  public onServiceDateStartChange(date: Date): void {
    this.minDate = date;
    if (!this.formAccounting.get('serviceDateEnd').value) {
      this.changeUstVaDates(date);
    }
  }

  public onServiceDateEndChange(date: Date): void {
    this.maxDate = date;
    this.changeUstVaDates(date);
  }

  public changeUstVaDates(date: Date) {
    this.formService.prefillPreliminaryVatReturnDateByServiceDate(
      this.utilsService.dateToISOString(date),
      this.initialValue?.accounting?.preliminaryVatReturnDate,
      this.formAccounting.controls.preliminaryVatReturnDate,
    );
  }

  private clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  private changeServiceDateStart(value) {
    if (!this.minDate && value && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.formAccounting.controls.serviceDateStart.patchValue(value);
    }
  }
}
