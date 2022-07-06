import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit-grid',
  templateUrl: './pay-info-unit-grid.component.html',
  styleUrls: ['./pay-info-unit-grid.component.scss'],
})
export class PayInfoUnitGridComponent implements OnInit {
  dataSource;

  selection = new SelectionModel(true, []);

  tableForm: FormGroup;

  displayedColumns = ['select', 'dueDate', 'partnerCompany', 'purpose', 'isScheduled', 'amount', 'action'];

  headingDate = '';

  @Input() set groupData(group: { date: string; paymentInstances }) {
    if (group?.paymentInstances && group?.paymentInstances.length) {
      this.headingDate = group.date;
      this.initTable(group?.paymentInstances);
    }
  }

  @Output() selectPaymentInstances = new EventEmitter();

  @Output() revokePaymentInstanceApproval = new EventEmitter<number>();

  @Output() payPaymentInstance = new EventEmitter<number>();

  @Output() displaySummary = new EventEmitter<number>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private fb: FormBuilder) {
    this.tableForm = this.fb.group({
      paymentInstances: this.fb.array([]),
    });
  }

  public ngOnInit(): void {
    this.tableForm.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.selectPaymentInstances.emit(this.mapPaymentInstances());
    });
  }

  public initTable(paymentInstances): void {
    this.dataSource = new MatTableDataSource(paymentInstances);
    this.dataSource.sort = this.sort;
    this.setPaymentInstancesToForm(paymentInstances);
  }

  /**
   * Gets payment instances as form array
   */
  get paymentInstancesFormArray(): FormArray {
    return this.tableForm.get('paymentInstances') as FormArray;
  }

  /**
   * Sets payment instances to the form
   * @param paymentInstances - list of payment instances
   * @private
   */
  private setPaymentInstancesToForm(paymentInstances) {
    paymentInstances.forEach((paymentInstance) => {
      this.paymentInstancesFormArray.push(this.setFormArray(paymentInstance));
    });
  }

  /**
   * Sets payment instance to the form array
   * @param paymentInstance - payment instance
   * @private
   */
  private setFormArray(paymentInstance) {
    return this.fb.group({
      informationUnitId: [paymentInstance.informationUnitId],
      scheduledPaymentId: [paymentInstance.scheduledPaymentId],
      purpose: [paymentInstance.purpose],
    });
  }

  public toggle(row): void {
    this.selection.toggle(row);
    this.selectPaymentInstances.emit(this.mapPaymentInstances());
  }

  /** Whether the number of selected elements matches the total number of rows. */
  public isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  public masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.dataSource.data);
    }
    this.selectPaymentInstances.emit(this.mapPaymentInstances());
  }

  public onPayPaymentInstance(id: number): void {
    this.payPaymentInstance.emit(id);
  }

  public onRevokePaymentInstanceApproval(id: number): void {
    this.revokePaymentInstanceApproval.emit(id);
  }

  private mapPaymentInstances() {
    return (this.selection.selected || []).map((item, i) => {
      return { ...item, purpose: this.paymentInstancesFormArray.value[i]?.purpose };
    });
  }
}
