import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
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

import {
  AccountService,
  FormService,
  NotificationService,
  RefObjectService,
  UtilsService,
} from '@app/core/services';
import { ReactiveFormComponent } from '@app/shared/abstracts/reactive-form.component';
// eslint-disable-next-line import/no-cycle
import { TranslateService } from '@ngx-translate/core';
// eslint-disable-next-line import/no-cycle
import { EditBookingDialogData } from '../edit-booking-dialog.component';
import { PositionService } from '../position.service';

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

  @Output() public deleteJournalEntries = new EventEmitter<JournalEntry>();

  @Output() public createEditJournalEntries = new EventEmitter<JournalEntry[]>();

  public positions: any[];

  public isReversed: boolean;

  public totalAmount: number;

  public refObjectType: string;

  public sidesDifference: number;

  public isIncomingInvoice: boolean;

  public paymentInstancesSum: number;

  public isRefObjectTypePerson: boolean;

  public currencyList = CURRENCY_LIST;

  public prevTaxGroupType: TaxAccountGroupType;

  public taxAccountsType: typeof TaxAccountType;

  public taxQuotaPercentageArray: number[] = [];

  public taxAccountGroupType = TaxAccountGroupType;

  public sourceTypes: typeof JournalEntrySourceType;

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
    private utilsService: UtilsService,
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
    if (informationUnit?.category) {
      this.isIncomingInvoice = this.accountService.isIncomingInvoice(informationUnit.category);
      this.isReversed =
        informationUnit.category === Categories.DEBIT_CONTRACT ||
        informationUnit.category === Categories.OUTGOING_INVOICE;
    }
    const journalEntries = this.getJournalEntries(paymentInstances, journalEntry);
    this.sourceTypes = JournalEntrySourceType;
    this.positions = this.getPositions(journalEntries);
    this.refObjectType = this.refObjectService.getRefObjectType(this.selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
    this.totalAmount = this.utilsService.toMoneyPrecision(
      this.calculatePaymentInstancesTotalSum(paymentInstances),
    );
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

  public onFormSubmit(): void {
    const { positions } = this.form.value;
    if (this.form.valid) {
      const formValue = positions
        .filter((position: any) => position?.documentDate)
        .map((position) =>
          this.formService.createJornalEntryFromPosition(
            position,
            this.partner,
            this.selectedRefObjectId,
            this.sourceType,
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
        this.sourceType,
        this.informationUnit,
      );
      this.deleteJournalEntries.emit(curentJournalEntries);
    } else {
      this.positions = this.positions.filter((val) => val);
      const formArray = <FormArray>this.form.controls.positions;
      formArray.removeAt(formIndex);
    }
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== formIndex);
  }

  public changeNetto(netto: number, index: number): void {
    this.positionService.changeNetto(netto, index);
  }

  public changeUst(value: number, index: number): void {
    this.positionService.changeUst(value, index);
  }

  public changeBetrag(betrag: number, index: number): void {
    this.positionService.changeBetrag(betrag, index);
  }

  public changeTaxRate(id: number, index: number): void {
    this.positionService.changeTaxRate(id, index);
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

  private onPositionsChanges(form): void {
    const { paymentInstances } = this.editBookingDialogData;
    form.controls.positions.valueChanges.pipe(untilDestroyed(this)).subscribe((positions) => {
      this.paymentInstancesSum = this.calculatePaymentInstancesSum(positions);
      this.sidesDifference = paymentInstances.length
        ? this.calculateSidesDifference(
            this.paymentInstancesSum,
            this.calculatePaymentInstancesTotalSum(paymentInstances),
          )
        : 0;
    });
  }

  private calculateSidesDifference(paymentInstancesSum: number, totalAmount: number): number {
    return (
      this.utilsService.toMoneyPrecision(paymentInstancesSum) -
      this.utilsService.toMoneyPrecision(totalAmount)
    );
  }

  private calculatePaymentInstancesSum(positions): number {
    return positions
      ?.map((value) =>
        value?.betrag ? +value.betrag : this.utilsService.toMoneyPrecision(value?.netto || 0),
      )
      .reduce((prev, next) => prev + next);
  }

  private calculatePaymentInstancesTotalSum(paymentInstances: PaymentInstance[]): number {
    return paymentInstances?.length
      ? paymentInstances
          ?.map((value) => (value?.totalAmount ? this.utilsService.toMoneyPrecision(value?.totalAmount) : 0))
          ?.reduce((prev, next) => prev + next)
      : 0;
  }

  public handleVatReturnDateChange(value, i: number, manual = false) {
    this.taxQuotaPercentageArray[i] = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this.selectedRefObjectId,
      value,
    );
  }
}
