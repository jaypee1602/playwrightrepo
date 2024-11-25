import { Component, Inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { PaymentInstance } from '@app/shared/models';

@Component({
  // standalone: true,
  templateUrl: './extend-bookings.component.html',
  styleUrls: ['./extend-bookings.component.scss'],
})
export class ExtendBookingsComponent {
  dataSource;

  displayedColumns = ['select', 'dueDate', 'accountName', 'serviceDates', 'amount'];

  selection = new SelectionModel(true, []);

  _payments = [];

  public editMode = signal<boolean>(false);

  get payments() {
    return this._payments;
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PaymentInstance[],
    private dialogRef: MatDialogRef<ExtendBookingsComponent>,
  ) {
    this.dataSource = new MatTableDataSource(this.getUniqueAccounts([...this.data]));
    console.warn(this.dataSource.data);
  }

  /** get last record for each uniq account */
  getUniqueAccounts(paymentInstance: PaymentInstance[]) {
    const accounts = new Set();
    const result: PaymentInstance[] = [];
    const sortedPayments = paymentInstance
      .sort((a, b) => new Date(b.executionDateTime).getTime() - new Date(a.executionDateTime).getTime())
      .map(this.populateScheduleAmount);
    sortedPayments.forEach((payment) => {
      const account = payment.journalEntries[0].debitPositions[0].bookingAccountId;
      if (!accounts.has(account)) {
        result.push(payment);
        accounts.add(account);
      }
    });

    return result;
  }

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
    this.selection.toggle(payment);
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

  next() {
    this.displayedColumns.shift();
    this.editMode.set(true);
  }

  prev() {
    this.displayedColumns.unshift('select');
    this.editMode.set(false);
  }
}
