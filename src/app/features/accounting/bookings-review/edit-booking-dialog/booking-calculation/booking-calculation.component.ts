import { Component, Input, OnInit } from '@angular/core';
import { EditBookingDialogData, JournalEntrySourceType, PaymentInstance } from '@app/shared/models';
import { FormService, UtilsService } from '@app/shared/services/local';

@Component({
  selector: 'do-calculation-component',
  templateUrl: './booking-calculation.component.html',
  styleUrls: ['./booking-calculation.component.scss'],
})
export class BookingCalculationComponent implements OnInit {
  public totalAmount: number;

  public sidesDifference: number;

  public paymentInstancesSum: number;

  public sourceTypes: typeof JournalEntrySourceType;

  @Input() public sourceType: JournalEntrySourceType;

  @Input() public editBookingDialogData: EditBookingDialogData;

  constructor(
    private utilsService: UtilsService,
    private formService: FormService,
  ) {}

  public ngOnInit(): void {
    this.sourceTypes = JournalEntrySourceType;
    const { paymentInstances } = this.editBookingDialogData;
    this.totalAmount = this.utilsService.toMoneyPrecision(
      this.calculatePaymentInstancesTotalSum(paymentInstances),
    );
  }

  public calculatePositionsSum(positions): void {
    const { paymentInstances } = this.editBookingDialogData;
    this.paymentInstancesSum = this.calculatePaymentInstancesSum(positions);
    this.sidesDifference = paymentInstances.length
      ? this.calculateSidesDifference(
          this.paymentInstancesSum,
          this.calculatePaymentInstancesTotalSum(paymentInstances),
        )
      : 0;
  }

  private calculateSidesDifference(paymentInstancesSum: number, totalAmount: number): number {
    return (
      this.utilsService.toMoneyPrecision(paymentInstancesSum) -
      this.utilsService.toMoneyPrecision(totalAmount)
    );
  }

  private calculatePaymentInstancesSum(positions): number {
    if (positions.length === 0) {
      return 0;
    }
    let journalEntries = [];
    this.editBookingDialogData.paymentInstances.forEach((item) => {
      item?.journalEntries?.forEach((entry) => {
        if (entry?.sourceType !== JournalEntrySourceType.MATCHING) {
          journalEntries.push({ ...entry });
        }
      });
    });
    journalEntries = journalEntries.filter(
      (journalEntry) => !positions.some((position) => position.id === journalEntry.id),
    );
    const otherTabsAmount = journalEntries
      .map((journalEntry) =>
        this.formService.getPositionFromJournalEntry(
          journalEntry,
          this.editBookingDialogData.informationUnit,
          this.editBookingDialogData.paymentInstances,
        ),
      )
      .map((value) => (value?.betrag ? +value.betrag : this.utilsService.toMoneyPrecision(value?.netto || 0)))
      .reduce((prev, next) => prev + next, 0);
    const currentTabAmount = positions
      .filter((item) => item.sourceType !== JournalEntrySourceType.MATCHING)
      ?.map((value) =>
        value?.betrag ? +value.betrag : this.utilsService.toMoneyPrecision(value?.netto || 0),
      )
      .reduce((prev, next) => prev + next, 0);
    return currentTabAmount + otherTabsAmount;
  }

  private calculatePaymentInstancesTotalSum(paymentInstances: PaymentInstance[]): number {
    return paymentInstances?.length
      ? paymentInstances
          ?.map((value) =>
            value?.totalAmount ? this.utilsService.toMoneyPrecision(value?.totalDueAmount) : 0,
          )
          ?.reduce((prev, next) => prev + next)
      : 0;
  }
}
