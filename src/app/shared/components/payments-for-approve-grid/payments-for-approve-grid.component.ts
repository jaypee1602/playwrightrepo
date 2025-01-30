import { animate, state, style, transition, trigger } from '@angular/animations';
import { SelectionModel } from '@angular/cdk/collections';
import { AsyncPipe, NgClass, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { PaymentInstance } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { InfoUnitService } from '@app/shared/services/local';
import { TranslateModule } from '@ngx-translate/core';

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
  standalone: true,
  imports: [
    MatTableModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    TranslateModule,
    NgIf,
    NgClass,
    PipesModule,
    AsyncPipe,
  ],
})
export class PaymentsForApproveGridComponent {
  dataSource;

  displayedColumns: string[];

  selection = new SelectionModel(true, []);

  totalAmount = 0;

  _payments = [];

  @Input() set payments(payments) {
    const scheduledPayments = payments.filter((payment) => payment.executionDateTime);
    const regularPayments = payments.filter((payment) => !payment.executionDateTime);
    const allPayments = [...scheduledPayments, ...regularPayments];
    this._payments = allPayments.map(this.populateScheduleAmount);
    this.displayedColumns = this.viewMode
      ? ['dueDate', 'accountName', 'serviceDates', 'amount']
      : ['select', 'dueDate', 'accountName', 'serviceDates', 'amount', 'validated', 'approved'];
    this.initTable(this._payments);
    this.selection?.clear();
    this.masterToggle();
  }

  get payments() {
    return this._payments;
  }

  @Output() selectPaymentsForValidate: EventEmitter<PaymentInstance[]> = new EventEmitter();

  @Output() selectPaymentsForApprove: EventEmitter<PaymentInstance[]> = new EventEmitter();

  @Input() viewMode = false;

  constructor(private infoUnitService: InfoUnitService) {}

  initTable(payments: PaymentInstance[]): void {
    const sortedPayments = payments.sort(
      (a, b) => new Date(b.executionDateTime).getTime() - new Date(a.executionDateTime).getTime(),
    );
    this.dataSource = new MatTableDataSource(sortedPayments);
  }

  isDebit(category) {
    return this.infoUnitService.isDebtor(category);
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

  /** Whether all selected payments are approved */
  isAllApproved(): boolean {
    return this.payments.every((item) => item.approvedDate);
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    const payments = this.dataSource.data;
    if (this.isAllSelected()) {
      this.selection.clear();
      this.selectPaymentsForValidate.emit([]);
      this.selectPaymentsForApprove.emit([]);
    } else {
      const notApprovedPayments = payments.filter((payment) => !payment.approvedDate);
      this.selection.select(...notApprovedPayments);
      this.selectPaymentsForValidate.emit(this.selection.selected);
      this.selectPaymentsForApprove.emit(this.selection.selected);
    }
    this.calculateTotalAmount();
  }

  toggle(payment): void {
    if (payment?.approvedDate) {
      return;
    }
    this.selection.toggle(payment);
    this.selectPaymentsForValidate.emit(this.selection.selected);
    this.selectPaymentsForApprove.emit(this.selection.selected);
    this.calculateTotalAmount();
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

  calculateTotalAmount() {
    this.totalAmount = (this.selection.selected || []).reduce((acc, { approved, $amount }) => {
      return approved ? null : acc + $amount;
    }, 0);
  }
}
