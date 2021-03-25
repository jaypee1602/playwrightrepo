import { Account, Position } from '@app/core/models';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { isEqual } from 'lodash';

@Component({
  selector: 'do-journal-entry-positions-list',
  templateUrl: './journal-entry-positions-list.component.html',
  styleUrls: ['./journal-entry-positions-list.component.scss'],
})
export class JournalEntryPositionsListComponent {
  dataSource: MatTableDataSource<Position>;

  displayedColumns: string[];

  filteredAccounts: Account[];

  private positionsList: Position[];

  @Input() accounts: Account[] = [];

  @Input() currency: string;

  @Input() set positions(positions: Position[]) {
    // ensure that positions has an index
    const mappedPositions = positions?.map((position, index) => {
      return { ...position, id: position.id ?? index };
    });
    if (isEqual(mappedPositions, this.positionsList)) {
      return;
    }

    if (positions) {
      this.displayedColumns = ['amount', 'account'];
      this.positionsList = mappedPositions;
      this.dataSource = new MatTableDataSource<Position>(mappedPositions);
    } else {
      this.displayedColumns = [];
      this.dataSource = new MatTableDataSource<Position>([]);
      this.positionsList = [];
    }
  }

  @Input() set otherSidePositions(positions: Position[]) {
    if (positions) {
      const otherSideAccountIds: number[] = positions.map(
        (position) => position.bookingAccountId,
      );
      const filteredAccounts = this.accounts.filter(
        (account) => !otherSideAccountIds.includes(account.id),
      );
      if (!isEqual(filteredAccounts, this.filteredAccounts)) {
        this.filteredAccounts = filteredAccounts;
      }
    }
  }

  @Output() positionsChanged = new EventEmitter<Position[]>();

  private emitChanges() {
    this.positionsChanged.emit(this.positionsList);
  }

  handleAccountSelect(position: Position, account: Account) {
    if (account) {
      const { id } = account;

      if (position.bookingAccountId !== id) {
        const positionIndex = this.positionsList.findIndex(
          (p) => p.id === position.id,
        );
        this.positionsList[positionIndex] = {
          ...this.positionsList[positionIndex],
          bookingAccountId: id,
        };
        this.dataSource = new MatTableDataSource<Position>(this.positionsList);

        this.emitChanges();
      }
    }
  }

  handleAmountChange(position: Position, amount: number) {
    const positionIndex = this.positionsList.findIndex(
      (p) => p.id === position.id,
    );
    this.positionsList[positionIndex] = {
      ...this.positionsList[positionIndex],
      amount,
    };
    this.emitChanges();
  }
}
