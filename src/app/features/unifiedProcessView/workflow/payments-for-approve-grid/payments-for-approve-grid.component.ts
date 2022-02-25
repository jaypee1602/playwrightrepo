import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ScheduledPayment } from '@app/core/models';
import { SelectionModel } from '@angular/cdk/collections';
import { animate, state, style, transition, trigger } from '@angular/animations';

interface ScheduledPaymentAugmented extends ScheduledPayment {
  $amount?: number;
}

@Component({
  selector: 'do-payments-for-approve-grid',
  templateUrl: './payments-for-approve-grid.component.html',
  styleUrls: ['./payments-for-approve-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class PaymentsForApproveGridComponent {
  dataSource;

  displayedColumns: string[];

  selection = new SelectionModel(true, []);

  expandedElement: ScheduledPayment | null;

  totalAmount = 0;

  _payments: ScheduledPayment[] = [];

  @Input() set payments(payments: ScheduledPayment[]) {
    this._payments = payments.map(this.populateScheduleAmount);
    this.displayedColumns = ['select', 'booking'];
    this.initTable(this._payments);
  }

  get payments(): ScheduledPayment[] {
    return this._payments;
  }

  @Output() validateScheduledPayments: EventEmitter<ScheduledPayment[]> = new EventEmitter();

  @Output() selectPaymentsForApprove: EventEmitter<ScheduledPayment[]> = new EventEmitter();

  initTable(payments: ScheduledPaymentAugmented[]): void {
    this.dataSource = new MatTableDataSource(payments);
    this.selectOnlyApproved(payments);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Whether all selected payments are approved */
  isAllApproved(): boolean {
    return this.payments.every((item) => item.approved);
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    const payments = this.dataSource.data;
    if (this.isAllSelected()) {
      this.selection.clear();
      this.selectOnlyApproved(this.payments);
    } else {
      const notApproved = payments.filter((item) => !item.approved);
      this.selection.select(...notApproved);
    }
    this.selectPaymentsForApprove.emit(this.selection.selected);
    this.calculateTotalAmount();
  }

  toggle(payment: ScheduledPayment): void {
    if (payment?.approved) {
      return;
    }
    this.selection.toggle(payment);
    this.selectPaymentsForApprove.emit(this.selection.selected);
    this.calculateTotalAmount();
  }

  private populateScheduleAmount(schedule: ScheduledPaymentAugmented) {
    return {
      ...schedule,
      $amount: schedule.journalEntries.reduce((acc, entry) => {
        const current = entry.debitPositions.reduce((accum, { amount }) => accum + amount, 0);
        return current + acc;
      }, 0),
    };
  }

  calculateTotalAmount() {
    this.totalAmount = (this.selection.selected || []).reduce((acc, { approved, $amount }) => {
      return approved ? null : acc + $amount;
    }, 0);
  }

  selectOnlyApproved(payments: ScheduledPaymentAugmented[]) {
    const approvedPayments = payments.filter((item) => !!item.approved);
    this.selection.select(...approvedPayments);
  }
}
