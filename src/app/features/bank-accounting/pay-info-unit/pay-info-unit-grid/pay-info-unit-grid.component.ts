import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { PaymentInstance, PaymentInstanceTypes } from '@app/core/models';
import { PaymentStatus } from '@app/constants';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit-grid',
  templateUrl: './pay-info-unit-grid.component.html',
  styleUrls: ['./pay-info-unit-grid.component.scss'],
})
export class PayInfoUnitGridComponent implements OnInit {
  public dataSource: MatTableDataSource<PaymentInstance>;

  public selection: SelectionModel<PaymentInstance>;

  public tableForm: FormGroup;

  public displayedColumns = [
    'select',
    'dueDate',
    'status',
    'partnerCompany',
    'purpose',
    'isScheduled',
    'amount',
    'action',
  ];

  public headingDate = '';

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public paymentStatusTypes: typeof PaymentStatus;

  @Input() set groupData(group: { date: string; paymentInstances: PaymentInstance[] }) {
    if (group?.paymentInstances && group?.paymentInstances.length) {
      this.headingDate = group.date;
      this.initTable(group?.paymentInstances);
    }
  }

  @Input() selectedPayments: any[] = [];

  @Output() public selectPaymentInstances = new EventEmitter<PaymentInstance[]>();

  @Output() public revokePaymentInstanceApproval = new EventEmitter<number>();

  @Output() public payPaymentInstance = new EventEmitter<number>();

  @Output() public displaySummary = new EventEmitter<number>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private formBuilder: FormBuilder) {
    this.tableForm = this.createPayInfoUnitForm(this.formBuilder);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.paymentStatusTypes = PaymentStatus;
    this.selection = new SelectionModel(
      true,
      this.dataSource?.data.filter((x) => this.selectedPayments.some((t) => t.id === x.id)),
    );
    this.onPaymentInstancesChange();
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

  public toggle(row: PaymentInstance | any): void {
    if (row.status !== this.paymentStatusTypes.paymentIn) {
      this.selection.toggle(row);
      this.selectPaymentInstances.emit(this.mapPaymentInstances());
    }
  }

  /** Whether the number of selected elements matches the total number of rows. */
  public isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.filter(
      (item: PaymentInstance | any) => item.status !== this.paymentStatusTypes.paymentIn,
    ).length;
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
      const filteredData = this.dataSource.data.filter(
        (item: PaymentInstance | any) => item.status !== this.paymentStatusTypes.paymentIn,
      );
      this.selection.select(...filteredData);
    }
    this.selectPaymentInstances.emit(this.mapPaymentInstances());
  }

  public onPayPaymentInstance(id: number): void {
    this.payPaymentInstance.emit(id);
  }

  public onRevokePaymentInstanceApproval(id: number): void {
    this.revokePaymentInstanceApproval.emit(id);
  }

  /**
   * Sets payment instance to the form array
   * @param paymentInstance - payment instance
   * @private
   */
  private setFormArray(paymentInstance) {
    return this.formBuilder.group({
      informationUnitId: [paymentInstance.informationUnitId],
      scheduledPaymentId: [paymentInstance.scheduledPaymentId],
      purpose: [paymentInstance.purpose],
    });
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

  private mapPaymentInstances() {
    return (this.selection.selected || []).map((item, i) => {
      return { ...item, purpose: this.paymentInstancesFormArray.value[i]?.purpose };
    });
  }

  private onPaymentInstancesChange(): void {
    this.tableForm.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.selectPaymentInstances.emit(this.mapPaymentInstances());
    });
  }

  private createPayInfoUnitForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      paymentInstances: this.formBuilder.array([]),
    });
  }
}
