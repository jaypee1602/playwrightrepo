import { Account, Position } from '@app/core/models';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import isEqual from 'lodash/isEqual';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'do-journal-entry-positions-list',
  templateUrl: './journal-entry-positions-list.component.html',
})
export class JournalEntryPositionsListComponent {
  dataSource: MatTableDataSource<Position>;

  displayedColumns: string[];

  filteredAccounts: Account[];

  formGroup: FormGroup;

  private positionsList: Position[];

  _accounts: Account[] = [];

  @Input() set accounts(accounts: Account[]) {
    this._accounts = accounts;
    this.filteredAccounts = accounts;
  }

  get accounts(): Account[] {
    return this._accounts;
  }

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
      const otherSideAccountIds: number[] = positions.map((position) => position.bookingAccountId);
      const filteredAccounts = this.accounts.filter((account) => !otherSideAccountIds.includes(account.id));
      if (!isEqual(filteredAccounts, this.filteredAccounts)) {
        this.filteredAccounts = filteredAccounts;
      }
    }
  }

  @Output() positionsChanged = new EventEmitter<Position[]>();

  constructor(private fb: FormBuilder) {
    // formGroup is added to the 'do-accounts-select' to clear value on refObject change
    this.formGroup = this.fb.group({
      bookingAccountId: [null],
    });
  }

  private emitChanges() {
    this.positionsChanged.emit(this.positionsList);
  }

  handleAccountSelect(position: Position, account: Account): void {
    if (account) {
      const { id } = account;

      if (position.bookingAccountId !== id) {
        const positionIndex = this.positionsList.findIndex((p) => p.id === position.id);
        this.positionsList[positionIndex] = {
          ...this.positionsList[positionIndex],
          bookingAccountId: id,
        };
        this.dataSource = new MatTableDataSource<Position>(this.positionsList);

        this.emitChanges();
      }
    }
  }

  handleAmountChange(position: Position, amount: number): void {
    const positionIndex = this.positionsList.findIndex((p) => p.id === position.id);
    this.positionsList[positionIndex] = {
      ...this.positionsList[positionIndex],
      amount,
    };
    this.emitChanges();
  }
}
