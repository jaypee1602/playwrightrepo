import { Component, Input, EventEmitter, Output } from '@angular/core';
import {
  Account,
  Partner,
  CostCenter,
  JournalEntryAccounting,
  JournalEntrySourceType,
  PaymentInstance,
} from '@app/shared/models';
import { UtilsService, FormService } from '@app/shared/services/local';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-payment-scheduler-form',
  templateUrl: './payment-scheduler-form.component.html',
  styleUrls: ['./payment-scheduler-form.component.scss'],
})
export class PaymentSchedulerFormComponent {
  startDate: Date = this.utilsService.today();

  endDate: Date;

  endDateMode = false;

  scheduledPayments: PaymentInstance[] = [];

  newPositionsFormGroup: FormGroup;

  _preliminaryVatReturnDate;

  _documentDate;

  schedule: Array<{ executionDate: Date; bookingDate: Date }> = null;

  minDate: Date = new Date();

  maxDate: Date;

  executionDate: Date;

  _accountingData: JournalEntryAccounting;

  @Input() set accountingData(accounting: JournalEntryAccounting) {
    if (!accounting) {
      return;
    }

    this._accountingData = { ...accounting };

    const { serviceDateStart, serviceDateEnd, dueDate } = accounting;
    if (serviceDateStart) {
      this.startDate = new Date(serviceDateStart);
      this.minDate = new Date(serviceDateStart);
    }
    if (serviceDateEnd) {
      this.endDate = new Date(serviceDateEnd);
    }
    if (dueDate) {
      this.executionDate = new Date(dueDate);
    }

    this.endDateMode = !!serviceDateEnd;
  }

  @Input() isLoading = false;

  @Input() accounts: Account[] = [];

  @Input() disabled: boolean;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() costCenters1: CostCenter[];

  @Input() costCenters2: CostCenter[];

  @Input() defaultCost1Id: number = null;

  @Input() defaultCost2Id: number = null;

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: { year: string; month: string }) {
    this.newPositionsFormGroup.patchValue({
      accounting: { preliminaryVatReturnDate },
    });

    this._preliminaryVatReturnDate = preliminaryVatReturnDate;
  }

  @Input() set documentDate(documentDate: Date | string) {
    this._documentDate = documentDate;

    this.newPositionsFormGroup.patchValue({
      accounting: { documentDate },
    });
  }

  @Input() set scheduledArray(scheduledPayments: PaymentInstance[]) {
    this.scheduledPayments = [];
    // old
    this.scheduledPayments = scheduledPayments.map((schedule) => ({
      ...schedule,
      journalEntries: schedule.journalEntries.map((entry) => ({
        ...entry,
        // preliminaryVatReturnDate: this.getPreliminaryDateByExecutionDate(schedule.executionDateTime),
      })),
    }));
  }

  @Input() partner: Partner | Partial<Partner>;

  @Input() isApplicableForReverseCharge: boolean;

  @Output() isScheduledPaymentChanged = new EventEmitter<boolean>();

  @Output() deleteScheduledPayments = new EventEmitter<number[]>();

  @Output() updateScheduledPaymentInstances = new EventEmitter<FormGroup>();

  constructor(
    private utilsService: UtilsService,
    private formService: FormService,
  ) {
    this.newPositionsFormGroup = this.formService.getBlankDetailsForm(JournalEntrySourceType.UPV);
  }

  onDeleteScheduledPayments(scheduledPayments: PaymentInstance[]): void {
    const scheduledPaymentsIds = scheduledPayments.map(
      (scheduledPayment: PaymentInstance) =>
        scheduledPayment?.journalEntries.find((journalEntry) => journalEntry)?.paymentInstanceId,
    );
    this.deleteScheduledPayments.emit(scheduledPaymentsIds);
  }
}
