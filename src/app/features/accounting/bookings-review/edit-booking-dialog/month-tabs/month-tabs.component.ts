import { Component, EventEmitter, Input, Output } from '@angular/core';
import { JournalEntry, PaymentInstance } from '@app/core/models';
// eslint-disable-next-line import/no-cycle
import { EditBookingDialogData } from '../edit-booking-dialog.component';

@Component({
  selector: 'do-month-tabs',
  templateUrl: './month-tabs.component.html',
  styleUrls: ['./month-tabs.component.scss'],
})
export class MonthTabsComponent {
  public dates: string[];

  public selectedJournalEntry;

  public selectedIndex: number;

  public showAllPositions: boolean;

  public paymentInstances: PaymentInstance[];

  public isPaymentInstancesScheduled: boolean;

  public onTabNavigate: (id: number, tabNavigate: boolean) => void;

  @Input() set editBookingDialogData(data: EditBookingDialogData) {
    const { paymentInstances, dateType, journalEntry, tabNavigate } = data;
    this.onTabNavigate = tabNavigate;
    this.paymentInstances = paymentInstances;
    this.dates = [...new Set(this.getPaymentInstancesDates(paymentInstances, dateType))];
    this.isPaymentInstancesScheduled =
      journalEntry?.sourceType === 'UPV' &&
      this.paymentInstances?.every((position) => position?.type === 'SCHEDULED');
    this.selectedJournalEntry = journalEntry;
    this.selectedIndex = this.dates.indexOf(journalEntry[dateType]);
  }

  @Output() public selectDateTab = new EventEmitter<number>();

  public onTabChange(index: number, paymentInstances: PaymentInstance[]): void {
    this.selectDateTab.emit(index);
    const selectedJournalEntryId = this.getPaymentInstancesjournalEntries(paymentInstances)[index]?.id;
    this.onTabNavigate(selectedJournalEntryId, true);
  }

  private getPaymentInstancesDates(paymentInstances: PaymentInstance[], dateType: string): string[] {
    return this.getPaymentInstancesjournalEntries(paymentInstances)?.map(
      (journalEntriy) => journalEntriy[dateType],
    );
  }

  private getPaymentInstancesjournalEntries(paymentInstances: PaymentInstance[]): JournalEntry[] {
    return paymentInstances?.reduce(
      (acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries],
      [],
    );
  }
}
