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

import { CURRENCY_LIST, DATE_FORMATS } from '@app/constants';

import {
  Account,
  Categories,
  CostCenter,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/core/models';

import { AccountService, FormService, NotificationService, RefObjectService } from '@app/core/services';
import { ReactiveFormComponent } from '@app/shared/abstracts/reactive-form.component';
// eslint-disable-next-line import/no-cycle
import { TranslateService } from '@ngx-translate/core';
// eslint-disable-next-line import/no-cycle
import { EditBookingDialogData } from '../edit-booking-dialog.component';
import { PositionService } from '../position.service';
// eslint-disable-next-line import/no-cycle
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

  public positions: any[];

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
    this.form.statusChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.isFormStateValid.emit(this.form.valid);
    });

    this.taxAccountsType = TaxAccountType;
    const { paymentInstances, journalEntry, informationUnit } = this.editBookingDialogData;
    if (informationUnit?.category) {
      this.isIncomingInvoice = this.accountService.isIncomingInvoice(informationUnit.category);
      this.isReversed =
        informationUnit.category === Categories.DEBIT_CONTRACT ||
        informationUnit.category === Categories.OUTGOING_INVOICE;
    }
    const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
    this.sourceTypes = JournalEntrySourceType;
    this.positions = this.getPositions(journalEntries);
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
    this.setFormPostionForServie(this.form);
    this.onPositionsChanges(this.form);
  }

  public showBruttoSumUpError(positionControls): boolean {
    if (!positionControls?.betrag?.touched) {
      return false;
    }

    const result =
      (positionControls?.ust?.value || 0) + (positionControls?.netto?.value || 0) !==
      positionControls?.betrag?.value;

    return result;
  }

  public checkNettoAndUstSum(positionControls) {
    if (
      Number(positionControls?.netto?.value) + Number(positionControls?.ust?.value || 0) !==
      Number(positionControls?.betrag?.value)
    ) {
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
    const { positions } = this.form.value;
    if (this.form.valid) {
      const formValue = positions
        .filter((position: any) => position?.documentDate)
        .filter((position: any) => position.sourceType !== JournalEntrySourceType.MATCHING)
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
      this.notificationService.open('fill required fields *', 'Fails', 'snackbar-fail');
    }
    this.form.markAsPristine();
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
    const formArray = <FormArray>this.form.controls.positions;
    formArray.removeAt(formIndex);
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== formIndex);
  }

  public changeNetto(netto: number, index: number): void {
    this.positionService.changeNetto(netto, index);
  }

  public changeBetrag(betrag: number, index: number): void {
    this.positionService.changeBetrag(betrag, index);
  }

  public changeTaxRate(id: number, index: number): void {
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

  private getPositions(journalEntries: JournalEntry[]): any[] {
    const { paymentInstances } = this.editBookingDialogData;
    return journalEntries?.length
      ? journalEntries.map((journalEntry) =>
          this.formService.getPositionFromJournalEntry(journalEntry, this.informationUnit, paymentInstances),
        )
      : [];
  }

  private setFormPostionForServie(formGroup: FormGroup): void {
    this.positionService.setformPositions(formGroup);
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
