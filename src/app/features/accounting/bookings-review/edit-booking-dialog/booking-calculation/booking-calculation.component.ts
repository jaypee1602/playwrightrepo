import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { JournalEntry, JournalEntrySourceType } from '@app/shared/models';
import { UtilsService } from '@app/shared/services/local';

@Component({
  selector: 'do-calculation-component',
  templateUrl: './booking-calculation.component.html',
  styleUrls: ['./booking-calculation.component.scss'],
})
export class BookingCalculationComponent {
  public totalAmount: number;

  public updatedTotalAmount: number;

  public totalAmountDifference: number;

  public savedTotalAmountDifference: number;

  public sourceTypes = JournalEntrySourceType;

  @Input() public sourceType: JournalEntrySourceType;

  @Input() public positionsOriginalValue = [];

  @Input() set positions(positions) {
    this.updatedTotalAmount = this.utilsService.toMoneyPrecision(
      this.calculatePaymentInstancesTotalSum(positions),
    );
    this.totalAmount = this.utilsService.toMoneyPrecision(
      this.calculatePaymentInstancesTotalSum(this.positionsOriginalValue),
    );
    this.totalAmountDifference = this.calculateSidesDifference(this.totalAmount, this.updatedTotalAmount);

    if (this.totalAmountDifference !== this.savedTotalAmountDifference) {
      this.totalAmountDifferenceChange.emit(this.totalAmountDifference);
      this.savedTotalAmountDifference = this.totalAmountDifference;
    }
  }

  @Output() totalAmountDifferenceChange = new EventEmitter<number>(null);

  public isMatched = input<boolean>(false);

  constructor(private utilsService: UtilsService) {}

  private calculateSidesDifference(originalAmount: number, newAmount: number): number {
    return this.utilsService.toMoneyPrecision(newAmount) - this.utilsService.toMoneyPrecision(originalAmount);
  }

  private calculatePaymentInstancesTotalSum(journalEntries: JournalEntry[]): number {
    return journalEntries.reduce((prev, next) => prev + Number(next.betrag), 0);
  }
}
