import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PaymentInstance } from '@app/core/models';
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

  @Input() set editBookingDialogData(data: EditBookingDialogData) {
    const { paymentInstances, dateType, journalEntry } = data;
    this.dates = [...new Set(this.getPaymentInstancesDates(paymentInstances, dateType))];
    this.selectedJournalEntry = journalEntry;
    this.selectedIndex = this.dates.indexOf(journalEntry[dateType]);
  }

  @Output() public selectDateTab = new EventEmitter<number[]>();

  private getPaymentInstancesDates(paymentInstances: PaymentInstance[], dateType: string): string[] {
    return paymentInstances
      ?.reduce((acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries], [])
      .map((journalEntriy) => journalEntriy[dateType]);
  }
}
