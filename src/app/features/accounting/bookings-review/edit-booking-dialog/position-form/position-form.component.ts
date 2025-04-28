import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  signal,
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
  PaymentInstanceStatusNumber,
  PaymentInstanceStatusString,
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
import { Observable } from 'rxjs';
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

  public positionsOriginalValue: JournalEntry[] = [];

  public isReversed: boolean;

  public refObjectType: string;

  public isIncomingInvoice: boolean;

  public isRefObjectTypePerson: boolean;

  public currencyList = CURRENCY_LIST;

  public taxAccountsType = TaxAccountType;

  public taxQuotaPercentageArray: number[] = [];

  public taxAccountGroupType = TaxAccountGroupType;

  public sourceTypes = JournalEntrySourceType;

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

  public canUseVAT$: Observable<boolean[]>;

  public taxTypes$: Observable<{ taxRate: string; vatType: string }[]>;

  protected readonly PaymentInstanceStatusString = PaymentInstanceStatusString;

  public isMatched = signal<boolean>(false);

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
    const { paymentInstances, journalEntry, informationUnit } = this.editBookingDialogData;
    const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
    // get positions for Edit form
    this.positions = this.getPositions(journalEntries);
    this.positionsOriginalValue = this.getPositions(journalEntries);
    this.isMatched.set(
      this.positionsOriginalValue?.some((position) =>
        this.isPositionMatched(position?.paymentInstance?.status),
      ),
    );
    this.refObjectType = this.refObjectService.getRefObjectType(this.selectedRefObjectId);

    this.form = this.formBuilder.group({
      positions: this.formBuilder.array(
        this.positions.map((position) => {
          if (position.sourceType === JournalEntrySourceType.MANUAL_BOOKING) {
            return this.positionService.createFormGroup(position, true);
          }
          return this.positionService.createFormGroup(
            position,
            false,
            this.taxAccountGroupType[informationUnit?.category],
          );
        }),
      ),
    });
    this.setFormPostionForServie(this.form);

    if (this.form && this.informationUnit) {
      this.positionService.setFormPositions(this.form);
      this.positionService.listenToChangesInFormArray(this.formPositions);
      this.positionService
        .getTaxTypeSubject()
        .pipe(untilDestroyed(this))
        .subscribe((taxTypes) => {
          this.taxTypes$ = this.positionService.getTaxTypeSubject();
          this.canUseVAT$ = this.positionService.getCanUseVATSubject();
        });

      const taxTypeArray = this.positions.map((position) => ({
        taxRate: position.taxType,
        vatType: position.vatType,
      }));

      this.positionService.setTaxTypeSubject(taxTypeArray);

      this.taxAccountsType = TaxAccountType;
      if (informationUnit?.category) {
        this.isIncomingInvoice = this.accountService.isIncomingInvoiceOrCostContract(
          informationUnit.category,
        );
        this.isReversed =
          informationUnit.category === Categories.REVENUE_CONTRACT ||
          informationUnit.category === Categories.OUTGOING_INVOICE;
      }
    }

    this.form.statusChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.isFormStateValid.emit(this.form.valid);
    });

    this.currency = this.positions[0]?.currency;
    this.documentDate = this.positions[0]?.documentDate;
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.editBookingDialogData?.previousValue) {
      const { paymentInstances, journalEntry } = changes.editBookingDialogData.currentValue;
      const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
      this.positions = this.getPositions(journalEntries);
      this.positionsOriginalValue = this.getPositions(journalEntries);

      if (this.form?.controls?.positions) {
        this.updatePositons(this.positions);
      }
    }
  }

  private isPositionMatched(status): boolean {
    return [PaymentInstanceStatusString.PARTIALLY_MATCHED, PaymentInstanceStatusString.MATCHED].includes(
      status,
    );
  }

  public getPositionsByPaymentInstanceId(paymentInstanceGroupId: number): JournalEntry[] {
    return this.form?.controls?.positions
      ?.getRawValue()
      ?.filter(
        (position) =>
          position.sourceType !== this.sourceTypes.MATCHING &&
          position.paymentInstanceGroupId === paymentInstanceGroupId,
      );
  }

  public getOriginalPositionsWithPaymentInstanceId(paymentInstanceGroupId: number): JournalEntry[] {
    return this.positionsOriginalValue.filter(
      (position) =>
        position.sourceType !== this.sourceTypes.MATCHING &&
        position.paymentInstanceGroupId === paymentInstanceGroupId,
    );
  }

  public isLastOccurrence(index: number, paymentInstanceGroupId: number): boolean {
    let lastIndex = -1;

    for (let i = index; i < this.positions.length; i += 1) {
      if (this.positions[i].paymentInstanceGroupId === paymentInstanceGroupId) {
        lastIndex = i;
      } else {
        break;
      }
    }

    return index === lastIndex;
  }

  public isReversedChargeTaxAmount(id: string): boolean {
    return this.positionService.isReversedChargeTaxAmount(id);
  }

  public ngAfterViewInit(): void {
    this.setPositons(this.positions);
  }

  public showBruttoSumUpError(positionControls): boolean {
    return this.positionService.showBruttoSumUpError(positionControls);
  }

  public checkNettoAndUstSum(positionControls): void {
    this.positionService.checkNettoAndUstSum(positionControls);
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

  public onAddPosition(sourcePosition: JournalEntry, index: number): void {
    this.positionService.addPosition(this.formPositions, sourcePosition, index);
    this.positions = this.formPositions.getRawValue();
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
      this.positions.splice(formIndex, 1);
    }
    const formArray = this.form.controls.positions as FormArray;
    formArray.removeAt(formIndex);
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== formIndex);
  }

  public changeBetrag(betrag: number, index: number): void {
    if (this.refObjectType !== undefined) {
      this.positionService.changeBetrag(betrag, index, this.refObjectType);
      this.positionService.calculateAmounts(index, this.refObjectType);
    }
  }

  public changeTaxRate(id: string, index: number): void {
    if (this.refObjectType !== undefined) {
      this.positionService.changeTaxRate(id, index, this.refObjectType);
    }
  }

  public handleVatReturnDateChange(value: string, index: number): void {
    this.taxQuotaPercentageArray[index] = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.selectedRefObjectId,
      value,
    );
  }

  public positionsWithoutMatched(): JournalEntry[] {
    return this.positions?.filter((_, i) => !this.isSourceTypeMatching(i));
  }

  public isSourceTypeMatching(i: number) {
    return this.form?.controls?.positions?.value?.[i]?.sourceType === JournalEntrySourceType.MATCHING;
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

            // if date type is preliminaryVatReturnDate: date format is yyyy-MM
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
    return paymentInstances.length
      ? paymentInstances.reduce((acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries], [])
      : journalEntry
        ? [journalEntry]
        : [];
  }

  isDeleteDisabled(sourceType: JournalEntrySourceType, status: string, positionsAmount) {
    return (
      sourceType === JournalEntrySourceType.MATCHING ||
      (PaymentInstanceStatusNumber[status] >= PaymentInstanceStatusNumber.PAID &&
        this.positionsWithoutMatched()?.length === 1)
    );
  }
}
