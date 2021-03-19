import { UtilsService } from '@app/core/services/utils.service';
import { JournalEntry, Account, Position } from '@app/core/models';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'do-journal-entry-positions-sides',
  templateUrl: './journal-entry-positions-sides.component.html',
  styleUrls: ['./journal-entry-positions-sides.component.scss'],
})
export class JournalEntryPositionsSidesComponent {
  debitSideDifference: number = null;

  creditSideDifference: number = null;

  sidesDifference: number = null;

  debitSideTotal: number = null;

  creditSideTotal: number = null;

  sidesIsMatch = true;

  private currentJournalEntry: JournalEntry = null;

  @Input()
  public get journalEntry(): JournalEntry {
    return this.currentJournalEntry;
  }

  public set journalEntry(value: JournalEntry) {
    this.currentJournalEntry = value;
    if (value === null) {
      this.resetDiff();
    }
  }

  @Input() accounts: Account[];

  @Input() total = 0;

  @Output() isBalanced = new EventEmitter<boolean>();

  @Output() journalEntryIsChanged = new EventEmitter<JournalEntry>();

  constructor(private utils: UtilsService) {}

  handlePositionsChange(side: 'debit' | 'credit', positions: Position[]) {
    const targetJournalEntry = { ...this.journalEntry };
    if (side === 'debit') {
      targetJournalEntry.debitPositions = this.sanitizePositions(positions);
    } else {
      targetJournalEntry.creditPositions = this.sanitizePositions(positions);
    }

    this.currentJournalEntry = targetJournalEntry;
    this.calculateSideDifference(targetJournalEntry);
    const allPositionsHasAccount =
      this.positionsHasAccount(targetJournalEntry.debitPositions) &&
      this.positionsHasAccount(targetJournalEntry.creditPositions);

    if (this.sidesDifference === 0 && allPositionsHasAccount) {
      this.journalEntryIsChanged.emit(targetJournalEntry);
    }
  }

  private sanitizePositions(positions: Position[]): Position[] {
    return positions.map((position) => ({
      ...position,
      amount: this.utils.toMoneyPrecision(position.amount),
    }));
  }

  private positionsHasAccount(positions: Position[]): boolean {
    return positions.every((position) => !!position.bookingAccountId);
  }

  handlePositionsAdd(side: 'debit' | 'credit') {
    const targetJournalEntry = { ...this.currentJournalEntry };
    if (side === 'debit') {
      targetJournalEntry.debitPositions = [
        ...targetJournalEntry.debitPositions,
        { amount: 0, bookingAccountId: null },
      ];
    } else {
      targetJournalEntry.creditPositions = [
        ...targetJournalEntry.creditPositions,
        { amount: 0, bookingAccountId: null },
      ];
    }
    this.currentJournalEntry = targetJournalEntry;
  }

  calculateSideDifference(journalEntry: JournalEntry) {
    this.debitSideTotal = this.utils.toMoneyPrecision(
      journalEntry.debitPositions.reduce(
        (acc, position) => acc + position.amount,
        0,
      ),
    );
    this.creditSideTotal = this.utils.toMoneyPrecision(
      journalEntry.creditPositions.reduce(
        (acc, position) => acc + position.amount,
        0,
      ),
    );
    this.sidesIsMatch = this.debitSideTotal === this.creditSideTotal;
    this.sidesDifference = this.utils.toMoneyPrecision(
      this.debitSideTotal - this.creditSideTotal,
    );
    this.debitSideDifference = this.utils.toMoneyPrecision(
      this.debitSideTotal - this.creditSideTotal,
    );
    this.creditSideDifference = this.utils.toMoneyPrecision(
      this.creditSideTotal - this.debitSideTotal,
    );
  }

  private resetDiff() {
    this.debitSideDifference = null;
    this.creditSideDifference = null;
    this.sidesDifference = null;
    this.debitSideTotal = null;
    this.creditSideTotal = null;
    this.sidesIsMatch = true;
  }
}
