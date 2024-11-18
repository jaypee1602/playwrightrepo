import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { AsyncPipe, NgClass, NgIf } from '@angular/common';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatIcon } from '@angular/material/icon';
import { MatLabel } from '@angular/material/form-field';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { SelectionModel } from '@angular/cdk/collections';
import { ActionItem } from '@app/shared/models/actionItems.model';
import { PaymentInstance } from '@app/shared/models';
import {ReactiveFormsModule} from "@angular/forms";
import {SharedTestModule} from "@app/shared/shared.module";

@Component({
  standalone: true,
  templateUrl: './extend-bookings.component.html',
  styleUrls: ['./extend-bookings.component.scss'],
  imports: [
    MatDialogTitle,
    TranslateModule,
    AsyncPipe,
    MatCell,
    MatCellDef,
    MatCheckbox,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatIcon,
    MatLabel,
    MatRow,
    MatRowDef,
    MatTable,
    NgIf,
    PipesModule,
    NgClass,
    MatHeaderCellDef,
    ReactiveFormsModule,
    SharedTestModule,
  ],
})
export class ExtendBookingsComponent {
  dataSource;

  displayedColumns = ['select', 'dueDate', 'accountName', 'serviceDates', 'amount'];

  selection = new SelectionModel(true, []);

  _payments = [];

  get payments() {
    return this._payments;
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PaymentInstance[],
    private dialogRef: MatDialogRef<ExtendBookingsComponent>,
  ) {
    this.dataSource = new MatTableDataSource(this.getUniqueAccounts([...this.data]));
  }

  /** get last record for each uniq account */
  getUniqueAccounts(paymentInstance: PaymentInstance[]) {
    const accounts = new Set();
    const result: PaymentInstance[] = [];
    const sortedPayments = paymentInstance.sort(
      (a, b) => new Date(b.executionDateTime).getTime() - new Date(a.executionDateTime).getTime(),
    );
    sortedPayments.forEach((payment) => {
      const account = payment.journalEntries[0].debitPositions[0].bookingAccountId;
      if (!accounts.has(account)) {
        result.push(payment);
        accounts.add(account);
      }
    });

    return result;
  }

  toggle(payment): void {
    if (payment?.approvedDate) {
    }
    // this.selection.toggle(payment);
    // this.selectPaymentsForValidate.emit(this.selection.selected);
    // this.selectPaymentsForApprove.emit(this.selection.selected);
    // this.calculateTotalAmount();
  }

  /** Whether all selected payments are approved */
  isAllApproved(): boolean {
    return this.payments.every((item) => item.approvedDate);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const notApproved = this.dataSource.data.filter((item) => !item.approvedDate).length;
    return numSelected === notApproved;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    const payments = this.dataSource.data;
    if (this.isAllSelected()) {
      this.selection.clear();
      // this.selectPaymentsForValidate.emit([]);
      // this.selectPaymentsForApprove.emit([]);
    } else {
      const notApprovedPayments = payments.filter((payment) => !payment.approvedDate);
      this.selection.select(...notApprovedPayments);
      // this.selectPaymentsForValidate.emit(this.selection.selected);
      // this.selectPaymentsForApprove.emit(this.selection.selected);
    }
    // this.calculateTotalAmount();
  }

  close() {
    this.dialogRef.close();
  }
}
