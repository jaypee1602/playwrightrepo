import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

import { CURRENCY_LIST, DATE_FORMATS } from '@app/shared/constants';

import {
  Account,
  Categories,
  CostCenter,
  DateTypes,
  EditBookingDialogData,
  FormPosition,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
  PaymentInstanceStatusString,
  PaymentInstanceTypes,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/shared/models';

import {
  AccountService,
  FormService,
  NotificationService,
  RefObjectService,
} from '@app/shared/services/local';
import { PositionService } from '@app/shared/services/local/position.service';
import { ReactiveFormComponent } from '@app/shared/abstracts/reactive-form.component';
import { TranslateService } from '@ngx-translate/core';
import currency from 'currency.js';
import { BehaviorSubject, Observable } from 'rxjs';
import { BookingCalculationComponent } from '../booking-calculation/booking-calculation.component';

@UntilDestroy()
@Component({
  selector: 'do-position-form',
  templateUrl: './position-form.component.html',
  styleUrls: ['./position-form.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class PositionFormComponent extends ReactiveFormComponent implements OnInit, AfterViewInit, OnChanges {
  @Input() public partner: Partner;

  @Input() public accounts: Account[];

  @Input() public selectedRefObjectId: number;

  @Input() public selectedDate: string;

  @Input() public informationUnit: InformationUnit;

  @Input() public costCenters1: CostCenter[] = [];

  @Input() public costCenters2: CostCenter[] = [];

  @Input() public sourceType: JournalEntrySourceType;

  @Input() public editBookingDialogData: EditBookingDialogData;

  @Output() public sidesDifferenceChange = new EventEmitter<number>();

  @Output() public deleteJournalEntries = new EventEmitter<JournalEntry>();

  @Output() public createEditJournalEntries = new EventEmitter<JournalEntry[]>();

  @Output() public isFormStateValid = new EventEmitter<boolean>();

  @ViewChild(BookingCalculationComponent) public bookingCalculationComponent: BookingCalculationComponent;

  public positions: JournalEntry[];

  public isReversed: boolean;

  public refObjectType: string;

  public isIncomingInvoice: boolean;

  public isRefObjectTypePerson: boolean;

  public currencyList = CURRENCY_LIST;

  public prevTaxGroupType: TaxAccountGroupType;

  public taxAccountsType: typeof TaxAccountType;

  public taxQuotaPercentageArray: number[] = [];

  public taxAccountGroupType = TaxAccountGroupType;

  public sourceTypes: typeof JournalEntrySourceType;

  public currency: string;

  public documentDate: string;

  public quotaPerYearList = [
    {
      name: '0%',
      value: 'VAT_0',
    },
    {
      name: '100%',
      value: 'VAT_100',
    },
    {
      name: this.translateService.instant('labels.custom'),
      value: 'QUOTA',
    },
  ];

  private canUseVATSubject: BehaviorSubject<boolean[]> = new BehaviorSubject<boolean[]>([]);

  public canUseVAT$: Observable<boolean[]> = this.canUseVATSubject.asObservable();

  private taxTypeSubject: BehaviorSubject<{ taxRate: string; vatType: string }[]> = new BehaviorSubject<
    { taxRate: string; vatType: string }[]
  >([]);

  public taxTypes$: Observable<{ taxRate: string; vatType: string }[]> = this.taxTypeSubject.asObservable();

  protected readonly PaymentInstanceStatusString = PaymentInstanceStatusString;

  constructor(
    formBuilder: FormBuilder,
    private formService: FormService,
    private positionService: PositionService,
    private refObjectService: RefObjectService,
    private notificationService: NotificationService,
    private accountService: AccountService,
    private translateService: TranslateService,
  ) {
    super(formBuilder);
  }

  public ngOnInit(): void {
    this.taxAccountsType = TaxAccountType;
    const { paymentInstances, journalEntry, informationUnit } = this.editBookingDialogData;
    const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
    this.positions = this.getPositions(journalEntries);

    this.form = this.formBuilder.group({
      positions: this.formBuilder.array(
        this.positions.map((position) => {
          return this.createPositionFormGroup(position);
        }),
      ),
    });

    if (this.form) {
      this.positionService.setFormPositions(this.form);
      this.form.statusChanges.pipe(untilDestroyed(this)).subscribe(() => {
        this.isFormStateValid.emit(this.form.valid);
      });
      this.formPositions.controls.forEach((control, index) => {
        control
          .get('vatType')
          ?.valueChanges.pipe(untilDestroyed(this))
          .subscribe((vatType) => {
            const taxTypes = this.taxTypeSubject.value;
            taxTypes[index] = {
              ...taxTypes[index],
              vatType,
            };
            this.taxTypeSubject.next(taxTypes);
          });
      });
      this.updateCanUseVAT();
    }

    const taxTypeArray = this.positions.map((position) => ({
      taxRate: position.taxType,
      vatType: position.vatType,
    }));
    this.taxTypeSubject.next(taxTypeArray);

    this.taxAccountsType = TaxAccountType;
    if (informationUnit?.category) {
      this.isIncomingInvoice = this.accountService.isIncomingInvoiceOrCostContract(informationUnit.category);
      this.isReversed =
        informationUnit.category === Categories.REVENUE_CONTRACT ||
        informationUnit.category === Categories.OUTGOING_INVOICE;
    }
    this.sourceTypes = JournalEntrySourceType;
    this.currency = this.positions[0]?.currency;
    this.documentDate = this.positions[0]?.documentDate;
    this.refObjectType = this.refObjectService.getRefObjectType(this.selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.editBookingDialogData?.currentValue) {
      const { paymentInstances, journalEntry } = changes.editBookingDialogData.currentValue;
      const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
      this.positions = this.getPositions(journalEntries);

      if (this.form && this.form.controls.positions) {
        this.updatePositons(this.positions);
      }
    }
  }

  public isReversedChargeTaxAmount(id: string): boolean {
    return this.positionService.isReversedChargeTaxAmount(id);
  }

  public ngAfterViewInit(): void {
    this.setPositons(this.positions);
    this.onPositionsChanges(this.form);
  }

  public showBruttoSumUpError(positionControls): boolean {
    if (!positionControls?.betrag?.touched) {
      return false;
    }

    let result;
    if (!this.isReversedChargeTaxAmount(positionControls?.taxBookingAccountId?.value)) {
      result =
        currency((positionControls?.ust?.value || 0) + (positionControls?.netto?.value || 0)).value !==
        currency(positionControls?.betrag?.value).value;
    } else {
      result =
        currency(positionControls?.netto?.value || 0).value !==
        currency(positionControls?.betrag?.value).value;
    }
    return result;
  }

  private createPositionFormGroup(position?: any): FormGroup {
    return this.formBuilder.group({
      id: [position?.id || null],
      sourceType: [position?.sourceType || ''],
      paymentInstanceId: [position?.paymentInstanceId || null],
      taxBookingAccountId: [position?.taxBookingAccountId || TaxAccountType.NONE],
      konto: [position?.konto || ''],
      gegenKonto: [position?.gegenKonto || ''],
      betrag: [position?.betrag || 0],
      netto: [position?.netto || 0],
      ust: [position?.ust || 0],
      vatType: [position?.vatType || null],
      isRecurring: [position?.isRecurring || false],
      preliminaryVatReturnDate: this.formBuilder.group({
        year: [position?.preliminaryVatReturnDate?.year || null],
        month: [position?.preliminaryVatReturnDate?.month || null],
      }),
      serviceDateStart: [position?.serviceDateStart || null],
      serviceDateEnd: [position?.serviceDateEnd || null],
      documentDate: [position?.documentDate || null],
      bookingNote: [position?.bookingNote || ''],
      belegfeld2: [position?.belegfeld2 || ''],
    });
  }

  public checkNettoAndUstSum(positionControls) {
    if (this.showBruttoSumUpError(positionControls)) {
      this.setErrorsForNettoAndUstSumUp(positionControls, { bruttoSumUpError: true });
    } else {
      this.setErrorsForNettoAndUstSumUp(positionControls, null);
    }
  }

  private setErrorsForNettoAndUstSumUp(positionControls, error: null | Record<string, boolean>): void {
    if (positionControls) {
      positionControls.ust?.setErrors(error);
      positionControls.taxBookingAccountId?.setErrors(error);
      positionControls.netto?.setErrors(error);
      positionControls.betrag?.setErrors(error);

      positionControls.netto?.markAsTouched();
      positionControls.ust?.markAsTouched();
      positionControls.taxBookingAccountId?.markAsTouched();
      positionControls.betrag?.markAsTouched();
    }
  }

  get formPositions(): FormArray {
    return this.form?.get('positions') as FormArray;
  }

  public onFormSubmit(): void {
    const { positions } = this.form.getRawValue();
    if (this.form.valid) {
      const formValue = positions
        .filter((position: FormPosition) => position?.documentDate)
        .filter((position: FormPosition) => position.sourceType !== JournalEntrySourceType.MATCHING)
        .map((position) =>
          this.formService.createJornalEntryFromPosition(
            position,
            this.partner,
            this.selectedRefObjectId,
            this.informationUnit,
          ),
        );
      this.createEditJournalEntries.emit(formValue);
    } else {
      this.notificationService.open(
        this.translateService.instant('notifications.fillRequired'),
        this.translateService.instant('notifications.fail'),
        'snackbar-fail',
      );
    }
    this.form.markAsPristine();
  }

  public onAddPosition(): void {
    const newPosition = this.createPositionFormGroup();
    this.formPositions.push(newPosition);
    this.positions = [...this.positions, newPosition.value];

    const currentTaxTypes = this.taxTypeSubject.value;
    currentTaxTypes.push({
      taxRate: newPosition.value.taxBookingAccountId,
      vatType: newPosition.value.vatType,
    });
    this.taxTypeSubject.next(currentTaxTypes);

    this.updateCanUseVAT();
  }

  public onRemovePosition(position, formIndex): void {
    if (position?.id) {
      const curentJournalEntries = this.formService.createJornalEntryFromPosition(
        position,
        this.partner,
        this.selectedRefObjectId,
        this.informationUnit,
      );
      this.deleteJournalEntries.emit(curentJournalEntries);
      this.positions.splice(formIndex, 1);
    } else {
      this.positions = this.positions.filter((val) => val);
    }
    const formArray = <FormArray>this.form.controls.positions;
    formArray.removeAt(formIndex);
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== formIndex);
  }

  private updateCanUseVAT(): void {
    const updatedCanUseVAT = (this.form.get('positions') as FormArray).controls.map((control) => {
      const taxRate = control.get('taxBookingAccountId')?.value;
      return (
        taxRate &&
        taxRate !== TaxAccountType.NONE &&
        taxRate !== TaxAccountType.IO &&
        taxRate !== TaxAccountType.O0
      );
    });

    this.canUseVATSubject.next(updatedCanUseVAT);
  }

  public changeBetrag(betrag: number, index: number): void {
    this.positionService.changeBetrag(betrag, index);
    this.positionService.calculateAmounts(index);
  }

  public changeTaxRate(id: string, index: number): void {
    this.updateCanUseVAT();
    const taxTypes = this.taxTypeSubject.value.slice();
    const vatType = this.formPositions.at(index).get('vatType').value;
    let vat;
    if (this.canUseVATSubject.value[index]) {
      vat = vatType ?? 'VAT_100';
    } else {
      vat = null;
    }
    taxTypes[index] = {
      taxRate: id,
      vatType: vat,
    };
    this.taxTypeSubject.next(taxTypes);
    this.positionService.changeTaxRate(id, index);
  }

  public handleVatReturnDateChange(value: string, index: number): void {
    this.taxQuotaPercentageArray[index] = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.selectedRefObjectId,
      value,
    );
  }

  public isSourceTypeMatching(i: number) {
    return this.form.controls.positions.value[i].sourceType === JournalEntrySourceType.MATCHING;
  }

  private setPositons(positions): void {
    this.form?.controls?.positions?.patchValue(positions);
  }

  private updatePositons(positions): void {
    this.form?.controls?.positions?.patchValue(positions);
  }

  private getPositions(journalEntries: JournalEntry[]) {
    // Edit form: months tab show only selected month data
    const { paymentInstances } = this.editBookingDialogData;
    return journalEntries?.length
      ? journalEntries
          .map((journalEntry) =>
            this.formService.getPositionFromJournalEntry(
              journalEntry,
              this.informationUnit,
              paymentInstances,
            ),
          )
          .filter((journalEntry) => {
            if (journalEntry.sourceType === JournalEntrySourceType.MANUAL_BOOKING) {
              return true;
            }
            if (journalEntry.paymentInstanceType === PaymentInstanceTypes.REGULAR) {
              return true;
            }
            // if type is scheduled
            if (this.editBookingDialogData.dateType === DateTypes.preliminaryVatReturnDate) {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              const { year } = journalEntry.preliminaryVatReturnDate;
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              const { month } = journalEntry.preliminaryVatReturnDate;
              return year === this.selectedDate?.split('-')[0] && month === this.selectedDate.split('-')[1];
            }
            return (
              journalEntry[this.editBookingDialogData.dateType].substring(0, 7) ===
              this.selectedDate.substring(0, 7)
            );
          })
      : [];
  }

  private setFormPostionForServie(formGroup: FormGroup): void {
    this.positionService.setFormPositions(formGroup);
  }

  private getJournalEntries(paymentInstances: PaymentInstance[], journalEntry: JournalEntry): JournalEntry[] {
    // eslint-disable-next-line no-nested-ternary
    return paymentInstances.length
      ? paymentInstances.reduce((acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries], [])
      : journalEntry
        ? [journalEntry]
        : [];
  }

  private onPositionsChanges(form: FormGroup): void {
    form.controls.positions.valueChanges.pipe(untilDestroyed(this)).subscribe((positions) => {
      if (this.bookingCalculationComponent) {
        this.bookingCalculationComponent.calculatePositionsSum(positions);
        this.sidesDifferenceChange.emit(this.bookingCalculationComponent.sidesDifference);
      }
    });
  }
}
