import { SelectionModel } from '@angular/cdk/collections';
import { AsyncPipe, KeyValuePipe, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, Inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';
import { NumberFormatterDirective } from '@app/shared/directives/input-transformation/number-formatter.directive';
import { Account, InformationUnit, JournalEntry, PaymentInstance, TaxAccountType } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade';
import {
  AccountService,
  FormService,
  InfoUnitService,
  LanguageService,
  PartnerService,
  RefObjectService,
  UtilsService,
} from '@app/shared/services/local';
import { PaymentInstanceActions } from '@app/store/entities/paymentInstance';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { TranslateModule } from '@ngx-translate/core';
import currency from 'currency.js';
import { PaymentsForApproveGridComponent } from '../payments-for-approve-grid/payments-for-approve-grid.component';

export enum ExtendsSteps {
  INIT,
  EDIT,
  SCHEDULED,
}

type GroupedByPaymentInstance = {
  [key: number]: PaymentInstance[];
};

@UntilDestroy()
@Component({
  templateUrl: './extend-bookings.component.html',
  styleUrls: ['./extend-bookings.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    NgClass,
    ReactiveFormsModule,
    PipesModule,
    AsyncPipe,
    TranslateModule,
    PaymentsForApproveGridComponent,
    NumberFormatterDirective,
    KeyValuePipe,
    MatDialogModule,
    MatCheckboxModule,
    MatTableModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
  ],
})
export class ExtendBookingsComponent implements OnInit {
  dataSource;

  displayedColumns = ['select', 'dueDate', 'accountName', 'serviceDates', 'amount'];

  selection = new SelectionModel(true, []);

  _payments = [];

  expandedIndex = 0;

  public currentStep = signal<ExtendsSteps>(ExtendsSteps.INIT);

  public tableForm: FormGroup;

  public editMode = signal<boolean>(false);

  public currentLocale = signal<string>('en-US');

  public updatedPaymentInstances = signal<GroupedByPaymentInstance>({});

  public isScheduledPaymentInstancesLoading = false;

  periods = [
    {
      value: 'MONTH',
      repeat: 12,
      label: 'time.monthly',
    },
    {
      value: 'QUARTER',
      repeat: 4,
      label: 'time.quarterly',
    },
    {
      value: 'HALF_YEAR',
      repeat: 2,
      label: 'time.halfYearly',
    },
    {
      value: 'YEAR',
      repeat: 1,
      label: 'time.yearly',
    },
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: {
      payments: PaymentInstance[];
      infoUnit: InformationUnit;
      accounts: Account[];
    },
    private dialogRef: MatDialogRef<ExtendBookingsComponent>,
    private fb: FormBuilder,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private partnerService: PartnerService,
    private infoUnitService: InfoUnitService,
    private utilsService: UtilsService,
    private actions$: Actions,
    private accountService: AccountService,
    private refObjectService: RefObjectService,
    private formService: FormService,
    private languageService: LanguageService,
  ) {
    this.initForm();
    this.listenUpdate();
  }

  ngOnInit() {
    this.currentLocale.set(this.languageService.getCurrentLocale());
    this._payments = this.getUniqueAccounts([...this.data.payments]);
    this.dataSource = new MatTableDataSource(this._payments);
  }

  fillFormWithSelected() {
    this.paymentsFormArray.clear();
    this.selection.selected.forEach((payment) => {
      this.paymentsFormArray.push(
        this.fb.group({
          price: [payment.$amount.toString(), Validators.required],
          period: [payment?.period ? payment.period : this.periods[0].value, Validators.required],
        }),
      );
    });
  }

  /** get last record for each uniq account */
  getUniqueAccounts(paymentInstance: PaymentInstance[]) {
    const sortedPayments = paymentInstance
      .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
      .map(this.populateScheduleAmount);
    const date = new Date(sortedPayments[0].dueDate);

    return sortedPayments.filter((payment) => {
      const dueDateMonth = new Date(payment.dueDate).getMonth();
      const dueDateYear = new Date(payment.dueDate).getFullYear();
      return dueDateMonth === date.getMonth() && dueDateYear === date.getFullYear();
    });
  }

  /**
   * calculate total amount for each schedule
   */
  private populateScheduleAmount(schedule) {
    return {
      ...schedule,
      $amount: schedule.journalEntries
        .filter((item) => item.lineItemValues)
        .reduce((acc, entry) => {
          const current = entry?.lineItemValues?.gross;
          return current + acc;
        }, 0),
    };
  }

  toggle(payment): void {
    if (this.currentStep() === ExtendsSteps.INIT) {
      this.selection.toggle(payment);
    }
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    return this.selection.selected.length === this.dataSource.data.length;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    const payments = this.dataSource.data;
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...payments);
    }
  }

  close() {
    this.dialogRef.close();
  }

  initForm() {
    this.tableForm = this.fb.group({
      paymentInstances: this.fb.array([]),
    });
  }

  /**
   * Gets payments as form array
   */
  get paymentsFormArray(): FormArray {
    return this.tableForm?.get('paymentInstances') as FormArray;
  }

  /**
   * go to the edit state
   */
  next() {
    this.currentStep.set(ExtendsSteps.EDIT);
    this.displayedColumns = ['period', 'repeats', 'accountName', 'partner', 'amount'];
    this.editMode.set(true);
    this.fillFormWithSelected();
    this.dataSource = new MatTableDataSource(this.selection.selected);
  }

  /**
   * go to the previous state
   */
  prev() {
    this.currentStep.set(ExtendsSteps.INIT);
    this.displayedColumns = ['select', 'dueDate', 'accountName', 'serviceDates', 'amount'];
    this.dataSource = new MatTableDataSource(this._payments);
    this.editMode.set(false);
  }

  /**
   * create scheduled payments
   */
  createBookings() {
    this.currentStep.set(ExtendsSteps.SCHEDULED);
    this.isScheduledPaymentInstancesLoading = true;
    const formatedJE = this.selection.selected.map((payment, index) => {
      const journalEntry = JSON.parse(JSON.stringify(payment.journalEntries[0]));
      const { repeat, value } = this.getPeriodObj(index);
      const gross = this.languageService.cleanUpCurrencyValue(
        this.paymentsFormArray.at(index).get('price')?.value,
      );
      this.calculateLineItems(gross, journalEntry);
      this.generateAccounts(journalEntry);
      return {
        informationUnitId: journalEntry.informationUnitId,
        journalEntry: {
          ...journalEntry,
          category: this.infoUnitService.getCategory(
            this.data.infoUnit.category,
            journalEntry,
            this.partnerService.getPartnerByID(payment.partnerId),
          ),
          isRecurring: true,
          id: null,
          paymentInstanceId: null,
          period: value,
          recurrences: repeat,
          status: null,
        },
        serviceDateEnd: this.getNextMonthDay1(
          new Date(this.utilsService.dateToISOString(journalEntry.serviceDateEnd, false)),
        ).slice(0, 7),
        serviceDateStart: this.getNextMonthDay1(
          new Date(this.utilsService.dateToISOString(journalEntry.serviceDateStart, false)),
        ).slice(0, 7),
        executionDate: this.getNextMonthDay1(payment.executionDateTime),
        period: value,
        recurrences: repeat,
      };
    });

    const createScheduledJournalEntries = { createScheduledDTOList: formatedJE };
    this.paymentInstanceFacadeService.createScheduledPaymentInstance(
      this.data.infoUnit.id,
      createScheduledJournalEntries,
    );
  }

  getPartnerName(id: number): string {
    return this.partnerService.getPartnerByID(id).company;
  }

  getPeriodObj(rowIndex) {
    const period = this.paymentsFormArray.at(rowIndex).get('period')?.value;
    return this.periods.find((item) => item.value === period);
  }

  protected readonly ExtendsSteps = ExtendsSteps;

  private listenUpdate() {
    this.actions$
      .pipe(ofType(PaymentInstanceActions.CreateScheduledPaymentInstanceSuccess), untilDestroyed(this))
      .subscribe((data) => {
        this.isScheduledPaymentInstancesLoading = false;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        const groupedByBookingAccoun: GroupedByPaymentInstance = data.paymentInstances.reduce(
          (result, item) => {
            if (!result[item.journalEntries[0].debitPositions[0].bookingAccountId]) {
              // eslint-disable-next-line no-param-reassign
              result[item.journalEntries[0].debitPositions[0].bookingAccountId] = [];
            }
            result[item.journalEntries[0].debitPositions[0].bookingAccountId].push(item);

            return result;
          },
          {},
        );
        this.updatedPaymentInstances.set(groupedByBookingAccoun);
      });
  }

  public calculateLineItems(betrag: number, journalEntry: JournalEntry): void {
    const formatedJournalEntry = journalEntry;
    const betragToCurrency = currency(betrag).value;
    const taxRateValue = this.accountService.getTaxAccountGroupById(journalEntry.taxType)?.value;
    const netto = currency(betragToCurrency / (1 + taxRateValue)).value;
    if (this.isReversedChargeTaxAmount(journalEntry.taxType)) {
      const ustValue = currency(betragToCurrency * taxRateValue).value;
      formatedJournalEntry.lineItemValues.net = +betrag;
      formatedJournalEntry.lineItemValues.taxAmount = ustValue;
      formatedJournalEntry.lineItemValues.gross = betragToCurrency;
    } else if (this.refObjectService.isRefObjectTypePerson(journalEntry.refObjectId)) {
      const ustValue = currency(0).value;
      formatedJournalEntry.lineItemValues.taxAmount = ustValue;
      formatedJournalEntry.lineItemValues.net = betrag;
      formatedJournalEntry.lineItemValues.gross = betragToCurrency;
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      formatedJournalEntry.lineItemValues.taxAmount = ustValue;
      formatedJournalEntry.lineItemValues.net = netto;
      formatedJournalEntry.lineItemValues.gross = betragToCurrency;
    }
  }

  public generateAccounts(journalEntry: JournalEntry): void {
    const newJournalEntry = journalEntry;
    const isReversedCharged = this.isReversedChargeTaxAmount(journalEntry.taxType);
    const taxQuotaIsExist = newJournalEntry.vatType !== undefined;
    const ustNumber = this.formService.calculateUStNumber(
      journalEntry.lineItemValues.taxAmount,
      journalEntry.lineItemValues.gross,
      journalEntry.lineItemValues.net,
    );
    const vatTypeValue = this.accountService.getTaxTypeById(newJournalEntry.vatType)?.value;
    const ustFinal = this.formService.calculateUStFinal(taxQuotaIsExist, vatTypeValue, ustNumber);

    const isIncoming = this.isIncoming(this.data.infoUnit.category);

    // tax positions
    if (journalEntry?.taxType && !this.refObjectService.isRefObjectTypePerson(journalEntry.refObjectId)) {
      const positionsDescriptor = this.accountService.getTaxAccountPositionsByGroupId(
        newJournalEntry.taxType as TaxAccountType,
        !!newJournalEntry.vatType,
        this.data.infoUnit.category,
        this.refObjectService.getRefObjectType(journalEntry.refObjectId),
      );

      if (positionsDescriptor) {
        // Update credit position if needed
        if (positionsDescriptor.creditAccountNumber) {
          const creditAmount = isReversedCharged
            ? (ustNumber ?? +ustNumber.toFixed(2))
            : (ustFinal ?? +ustFinal.toFixed(2));
          this.updateTaxPosition(
            isIncoming ? newJournalEntry.creditPositions : newJournalEntry.debitPositions,
            positionsDescriptor.creditAccountNumber,
            creditAmount,
          );
        }

        // Update debit position if needed
        if (positionsDescriptor.debitAccountNumber) {
          const debitAmount = !isReversedCharged
            ? (ustNumber ?? +ustNumber.toFixed(2))
            : (ustFinal ?? +ustFinal.toFixed(2));
          this.updateTaxPosition(
            isIncoming ? newJournalEntry.debitPositions : newJournalEntry.creditPositions,
            positionsDescriptor.debitAccountNumber,
            debitAmount,
          );
        }
      }
    }

    // amount positions
    this.updateAmountPosition(
      journalEntry.debitPositions,
      journalEntry.lineItemValues.gross,
      isReversedCharged,
    );
    this.updateAmountPosition(
      journalEntry.creditPositions,
      journalEntry.lineItemValues.gross,
      isReversedCharged,
    );
  }

  updateAmountPosition(positions, gross, isReversedCharged) {
    const taxAmount = positions.find((item) => item.isUst)?.amount || 0;
    const amountPosition = positions.find((item) => !item.isUst);
    amountPosition.amount = currency(isReversedCharged ? gross : gross - taxAmount).value;
  }

  // Helper function to handle position updates (credit or debit)
  updateTaxPosition = (positions, accountNumber, amount) => {
    const index = positions.findIndex((item) => item.bookingAccountId === accountNumber);
    if (index !== -1) {
      // eslint-disable-next-line no-param-reassign
      positions[index].amount = amount;
      // eslint-disable-next-line no-param-reassign
      positions[index].isUst = true;
    }
  };

  private isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  isIncoming(category) {
    return !this.infoUnitService.isDebtor(category);
  }

  getNextMonthDay1(date: Date): string {
    const nextMonth = new Date(date);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1);
    return nextMonth.toISOString().split('T')[0];
  }
}
