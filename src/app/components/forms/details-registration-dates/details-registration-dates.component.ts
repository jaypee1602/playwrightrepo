import { FormService, UtilsService } from '@app/core/services';
import { Component, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS, YEAR_RANGE } from '@app/constants';
import { FormChangeDetectorBase } from '@app/shared/abstracts/form-change-detection-base.abstract';
import { JournalEntryAccounting, InformationUnit } from '@app/core/models';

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

  private _isContract: boolean;

  @Input() set isContract(value: boolean) {
    this._isContract = value;
    this.handleCategoryType();
    this.resetChangeDetection();
  }

  get isContract(): boolean {
    return this._isContract;
  }

  @Output() focusOut = new EventEmitter();

  @Output() changes = new EventEmitter<{ invoiceNumber: string; accounting: JournalEntryAccounting }>();

  changeDocumentDate(value: Date): void {
    if (!this.minDate && value && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.formAccounting.controls.serviceDateStart.patchValue(value);
    }
  }

  changeDueDate(value: Date): void {
    if (!this.formAccounting.value.documentDate) {
      this.formAccounting.controls.documentDate.patchValue(value);
      this.changeDocumentDate(value);
    }
  }

  changeTerminationDate(): void {
    this.resubmissionDate = null;
    this.formContract.controls.resubmissionDate.patchValue(null);
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  setMaxResubmissionDate(date): Date {
    if (date) {
      // max resubmissionDate = latestTerminationDate - 14 days
      const formatDate = typeof date === 'string' ? date : date.format('YYYY-MM-DD');
      const maxResubmissionDate = new Date(formatDate);
      maxResubmissionDate.setDate(maxResubmissionDate.getDate() - 14);
      return maxResubmissionDate;
    }
    return null;
  }

  private clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  constructor(public formService: FormService, private utilsService: UtilsService) {
    super(formService);
  }

  handleCategoryType(): void {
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
    this.changes.emit({ ...value, accounting: value.accounting as JournalEntryAccounting });
  }

  // abstract methods of the base class //
  createInitialForm(): FormGroup {
    return this.formService.getBlankDetailsAccounting();
  }

  setInitialValue(iu: InformationUnit): void {
    super.setInitialValue(iu);
    this.formAccounting.get('dueDate').clearValidators();
    this.formAccounting.patchValue({ currency: 'EUR' });
  }

  setFormValue(iu: InformationUnit): void {
    const preliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(
      iu.accounting.preliminaryVatReturnDate || iu.accounting.serviceDateStart,
    );
    const dueDate =
      iu.accounting?.dueDate ||
      this.formService.getDueDateFromOCR(iu?.lineItems) ||
      iu.accounting?.documentDate;
    const accounting = { ...iu.accounting, preliminaryVatReturnDate, dueDate };
    this.formGroup.patchValue({ ...iu, accounting: accounting as JournalEntryAccounting });
    this.storeFormHash();
  }
  // --------------------------------- //

  disable(): void {
    super.disable();
    if (this.formContract) {
      this.formContract.disable();
    }
  }

  enable(): void {
    super.enable();
    if (this.formContract) {
      this.formContract.enable();
    }
  }

  ngOnDestroy(): void {
    this.destroy();
  }

  onServiceDateStartChange(date: Date): void {
    this.minDate = date;
    this.prefillPreliminaryVatReturnDateByServiceDate(this.utilsService.dateToISOString(date));
  }

  private prefillPreliminaryVatReturnDateByServiceDate(serviceDateStart: string): void {
    const preliminaryVatReturnDate = this.initialValue?.accounting?.preliminaryVatReturnDate;
    if (!preliminaryVatReturnDate && serviceDateStart) {
      const newPreliminaryVatReturnDate = this.formService.setPreliminaryVatReturnDate(serviceDateStart);
      this.formAccounting.controls.preliminaryVatReturnDate.patchValue(newPreliminaryVatReturnDate);
    }
  }
}
