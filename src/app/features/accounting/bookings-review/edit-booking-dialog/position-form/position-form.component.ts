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

import { CURRENCY_LIST, DATE_FORMATS, REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';

import {
  Account,
  Categories,
  CostCenter,
  EditBookingDialogData,
  FormPosition,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
  TaxAccountGroup,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/shared/models';

import {
  AccountService,
  FormService,
  NotificationService,
  RefObjectService,
} from '@app/shared/services/local';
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
export class PositionFormComponent implements OnInit, AfterViewInit, OnChanges {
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

  public formGroup: FormGroup;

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

  constructor(
    private formService: FormService,
    private refObjectService: RefObjectService,
    private notificationService: NotificationService,
    private accountService: AccountService,
    private translateService: TranslateService,
    private fb: FormBuilder,
  ) {}

  public ngOnInit(): void {
    const { paymentInstances, journalEntry, informationUnit } = this.editBookingDialogData;
    const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);

    this.positions = this.getPositions(journalEntries);
    this.formGroup = this.fb.group({
      positions: this.fb.array(this.positions.map((position) => this.createPositionFormGroup(position))),
    });

    this.formGroup.statusChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.isFormStateValid.emit(this.formGroup.valid);
    });

    this.taxAccountsType = TaxAccountType;
    if (informationUnit?.category) {
      this.isIncomingInvoice = this.accountService.isIncomingInvoice(informationUnit.category);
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
    if (changes?.editBookingDialogData?.previousValue) {
      const { paymentInstances, journalEntry } = changes.editBookingDialogData.currentValue;
      const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
      this.positions = this.getPositions(journalEntries);
      this.updatePositons(this.positions);
    }
  }

  public ngAfterViewInit(): void {
    this.setPositons(this.positions);
    this.onPositionsChanges(this.formGroup);
  }

  private createPositionFormGroup(position: any): FormGroup {
    return this.fb.group({
      id: [position.id],
      sourceType: [position.sourceType],
      paymentInstanceId: [position.paymentInstanceId],
      taxBookingAccountId: [position.taxBookingAccountId],
      konto: [position.konto],
      gegenKonto: [position.gegenKonto],
      betrag: [position.betrag],
      netto: [position.netto],
      ust: [position.ust],
      vatType: [position.vatType],
      isRecurring: [position.isRecurring],
      preliminaryVatReturnDate: this.fb.group({
        year: [position.preliminaryVatReturnDate?.year],
        month: [position.preliminaryVatReturnDate?.month],
      }),
      serviceDateStart: [position.serviceDateStart],
      serviceDateEnd: [position.serviceDateEnd],
      documentDate: [position.documentDate],
      bookingNote: [position.bookingNote],
      belegfeld2: [position.belegfeld2],
    });
  }

  get formPositions(): FormArray {
    return this.formGroup?.get('positions') as FormArray;
  }

  public showBruttoSumUpError(positionControls): boolean {
    if (!positionControls?.betrag?.touched) {
      return false;
    }

    const result =
      currency((positionControls?.ust?.value || 0) + (positionControls?.netto?.value || 0)).value !==
      currency(positionControls?.betrag?.value).value;

    return result;
  }

  public checkNettoAndUstSum(positionControls) {
    if (this.showBruttoSumUpError(positionControls)) {
      this.setErrorsForNettoAndUstSumUp(positionControls, { bruttoSumUpError: true });
    } else {
      this.setErrorsForNettoAndUstSumUp(positionControls, null);
    }
  }

  private setErrorsForNettoAndUstSumUp(positionControls, error: null | Record<string, boolean>): void {
    positionControls?.ust?.setErrors(error);
    positionControls?.taxBookingAccountId?.setErrors(error);
    positionControls?.netto?.setErrors(error);
    positionControls?.betrag?.setErrors(error);

    positionControls?.netto?.markAsTouched();
    positionControls?.ust?.markAsTouched();
    positionControls?.taxBookingAccountId?.markAsTouched();
    positionControls?.betrag?.markAsTouched();
  }

  public onFormSubmit(): void {
    const { positions } = this.formGroup.getRawValue();
    if (this.formGroup.valid) {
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
    this.formGroup.markAsPristine();
  }

  public onAddPosition(): void {
    this.positions = [...this.positions, null];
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
    const formArray = <FormArray>this.formGroup?.controls?.positions;
    formArray.removeAt(formIndex);
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== formIndex);
  }

  private isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  private getTaxRate(
    index: number,
    id?: string | number,
  ): { value: number; account: TaxAccountGroup; taxAccountId: number } {
    const taxAccountId = id || this.formPositions.at(index)?.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  public setValue(key: string, value: unknown, index: number): void {
    this.formPositions.at(index).patchValue({ [key]: value });
  }

  public changeBetrag(betrag: number, index: number): void {
    if (this.formPositions.at(index)?.get('taxBookingAccountId').value === null) {
      this.changeTaxRate(TaxAccountType.NONE, index);
    }
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositions.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = currency(this.getTaxRate(index, taxBookingAccountId)?.value).value;
    const netto = currency(betragToCurrency / (1 + taxRateValue)).value;
    if (this.isReversedChargeTaxAmount(this.formPositions.at(index).get('taxBookingAccountId').value)) {
      const ustValue = currency(betragToCurrency * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', +betrag, index);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', netto, index);
    }
  }

  private updateCanUseVAT(): void {
    const updatedCanUseVAT = this.formPositions.controls.map((control) => {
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

  public changeTaxRate(id: TaxAccountType, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(index, id);

    const netto = this.formPositions.at(index).get('netto').value;
    const betrag = currency(this.formPositions.at(index).get('betrag').value).value;
    const calculatedNetto = currency(betrag / (1 + value)).value;
    const taxRateValue = currency(this.getTaxRate(index, id)?.value).value;

    if (
      netto &&
      this.isReversedChargeTaxAmount(this.formPositions.at(index).get('taxBookingAccountId').value)
    ) {
      const ustValue = currency(betrag * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', betrag, index);
    } else if (betrag) {
      const ustValue = currency(betrag - calculatedNetto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', calculatedNetto, index);
    }

    this.updateCanUseVAT();
    this.handleTaxGroupType(taxAccountId, index);
  }

  public handleTaxGroupType(value: string | number, i: number): void {
    if (i === 0 && value) {
      const currTaxGroupType = this.accountService.isIdOfReverseChargeTaxAccountGroup(value)
        ? TaxAccountGroupType.INCOMING
        : TaxAccountGroupType.OUTGOING;
      if (currTaxGroupType !== this.prevTaxGroupType) {
        this.setFieldsAfterTaxTypeChange(i);
      }
      this.prevTaxGroupType = currTaxGroupType;
    }
  }

  public setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      this.setValue('taxBookingAccountId', 'NONE', index);
      const netto = this.formPositions.at(index).get('netto').value;
      if (netto) {
        const betrag = (+netto).toFixed(2);
        this.setValue('betrag', betrag, index);
      } else {
        this.setValue('betrag', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  public handleVatReturnDateChange(value: string, index: number): void {
    this.taxQuotaPercentageArray[index] = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.selectedRefObjectId,
      value,
    );
  }

  public isSourceTypeMatching(i: number) {
    return this.formGroup?.controls?.positions?.value[i].sourceType === JournalEntrySourceType.MATCHING;
  }

  private setPositons(positions): void {
    this.formGroup?.controls?.positions?.patchValue(positions);
  }

  private updatePositons(positions): void {
    this.formGroup?.controls?.positions?.patchValue(positions);
  }

  private getPositions(journalEntries: JournalEntry[]) {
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
          .filter(({ preliminaryVatReturnDate }) => {
            if (preliminaryVatReturnDate) {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              const { year } = preliminaryVatReturnDate;
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              const { month } = preliminaryVatReturnDate;
              return year === this.selectedDate?.split('-')[0] && month === this.selectedDate?.split('-')[1];
            }
            return true;
          })
      : [];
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
    form?.controls?.positions?.valueChanges.pipe(untilDestroyed(this)).subscribe((positions) => {
      if (this.bookingCalculationComponent) {
        this.bookingCalculationComponent.calculatePositionsSum(positions);
        this.sidesDifferenceChange.emit(this.bookingCalculationComponent.sidesDifference);
      }
    });
  }
}
