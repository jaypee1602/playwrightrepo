import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  EditBookingDialogData,
  JournalEntry,
  JournalEntrySourceType,
  PaymentInstance,
  PaymentInstanceTypes,
} from '@app/shared/models';

@Component({
  selector: 'do-month-tabs',
  templateUrl: './month-tabs.component.html',
  styleUrls: ['./month-tabs.component.scss'],
})
export class MonthTabsComponent {
  public dates: string[];

  public selectedJournalEntry;

  public selectedPaymentInstance: PaymentInstance;

  public selectedIndex: number;

  public paymentInstances: PaymentInstance[] = [];

  public isPaymentInstancesScheduled: boolean;

  public paymentInstanceTypes = PaymentInstanceTypes;

  @Input() set editBookingDialogData(data: EditBookingDialogData) {
    const { paymentInstances, dateType, journalEntry } = data;
    this.paymentInstances = paymentInstances;

    console.log('1111111 opalaa?', this.getPaymentInstancesDates(paymentInstances, dateType))
    this.dates = [...new Set(this.getPaymentInstancesDates(paymentInstances, dateType))];
    this.isPaymentInstancesScheduled =
      journalEntry?.sourceType === JournalEntrySourceType.UPV &&
      this.paymentInstances?.every((position) => position?.type === this.paymentInstanceTypes.SCHEDULED);
    this.selectedJournalEntry = journalEntry;
    this.selectedPaymentInstance = paymentInstances.find(
      (item) => item.id === journalEntry.paymentInstanceId,
    );
    this.selectedIndex =
      this.dates.indexOf(journalEntry[dateType]) >= 0 ? this.dates.indexOf(journalEntry[dateType]) : 0;
  }

  @Output() public selectDateTab = new EventEmitter<{ date: string }>();

  public onTabChange(tabIndex: number, paymentInstances: PaymentInstance[]): void {
    this.selectDateTab.emit({ date: this.dates[tabIndex] });
  }

  private getPaymentInstancesDates(paymentInstances: PaymentInstance[], dateType: string): string[] {
    return this.getPaymentInstancesjournalEntries(paymentInstances)
      ?.map((journalEntry: JournalEntry) => journalEntry[dateType])
      .filter((date: string) => date)
      .sort((a, b) => {
        const dateA = new Date(a).getTime();
        const dateB = new Date(b).getTime();

        return dateA - dateB;
      });
  }

  private getPaymentInstancesjournalEntries(paymentInstances: PaymentInstance[]): JournalEntry[] {
    return paymentInstances?.reduce(
      (acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries],
      [],
    );
  }
}
