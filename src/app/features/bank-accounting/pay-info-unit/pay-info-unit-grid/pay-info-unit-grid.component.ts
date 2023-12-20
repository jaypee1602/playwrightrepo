import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Paging, Partner, PaymentInstance, PaymentInstanceTypes } from '@app/shared/models';
import { PaymentStatus } from '@app/shared/constants';
import { merge, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { PartnerService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit-grid',
  templateUrl: './pay-info-unit-grid.component.html',
  styleUrls: ['./pay-info-unit-grid.component.scss'],
})
export class PayInfoUnitGridComponent implements OnInit, AfterViewInit {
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
    'totalAmount',
    'action',
  ];

  public headingDate = '';

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public paymentStatusTypes: typeof PaymentStatus;

  public length: number;

  public pageSize = 1;

  public pageIndex: number;

  public pageSizeOptions: number[] = [10, 20];

  public isLoading$: Observable<boolean> = null;

  @Input() matSortActive: string;

  @Input() SortDirection: string;

  @Input() set groupData(group: { date: string; paymentInstances: PaymentInstance[] }) {
    if (group?.paymentInstances && group?.paymentInstances.length) {
      this.headingDate = group.date;
      this.initTable(group?.paymentInstances);
    }
  }

  @Input() set pagination(pagination: Paging) {
    this.length = pagination?.totalElements;
    this.pageSize = pagination?.pageSize;
    this.pageIndex = pagination?.currentPageNumber;
  }

  @Input() selectedPayments: PaymentInstance[] = [];

  @Output() public selectPaymentInstances = new EventEmitter<{
    paymentInstance: PaymentInstance;
    checked: boolean;
  }>();

  @Output() public revokePaymentInstanceApproval = new EventEmitter<number>();

  @Output() public payPaymentInstance = new EventEmitter<number>();

  @Output() public displaySummary = new EventEmitter<number>();

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private formBuilder: FormBuilder, private partnerService: PartnerService) {
    this.tableForm = this.createPayInfoUnitForm(this.formBuilder);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.paymentStatusTypes = PaymentStatus;
    this.selection = new SelectionModel(
      true,
      this.dataSource?.data.filter((x) => this.selectedPayments.some((t) => t.id === x.id)),
    );
  }

  ngAfterViewInit() {
    merge(this.sort.sortChange, this.paginator.page)
      .pipe(
        untilDestroyed(this),
        tap(() => {
          this.paginate.emit({
            page: this.paginator.pageIndex,
            size: this.paginator.pageSize,
            sortProperty: this.sort.active,
            sortDirection: this.sort.direction,
          });
        }),
      )
      .subscribe();
  }

  public initTable(paymentInstances): void {
    this.dataSource = new MatTableDataSource(paymentInstances);
    this.dataSource.sort = this.sort;
    this.length = paymentInstances.length;
    this.setPaymentInstancesToForm(paymentInstances);
  }

  /**
   * Gets payment instances as form array
   */
  get paymentInstancesFormArray(): FormArray {
    return this.tableForm.get('paymentInstances') as FormArray;
  }

  public toggle(row): void {
    if (
      !this.selectedPayments[0] ||
      (row.status !== this.paymentStatusTypes.paymentIn &&
        this.selectedPayments[0]?.partner?.id === row?.partner.id)
    ) {
      this.selection.toggle(row);
      this.selectPaymentInstances.emit(this.mapPaymentInstances(row));
    }
  }

  /** Whether the number of selected elements matches the total number of rows. */
  public isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.filter(
      (item: PaymentInstance) => (item.status as PaymentInstance) !== this.paymentStatusTypes.paymentIn,
    ).length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  public masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    if (this.isAllSelected()) {
      this.selection.selected.forEach((item) => {
        this.selectPaymentInstances.emit({
          paymentInstance: item,
          checked: false,
        });
      });
      this.selection.clear();
    } else {
      const filteredData = this.dataSource.data.filter(
        (item: PaymentInstance) => (item.status as PaymentInstance) !== this.paymentStatusTypes.paymentIn,
      );
      this.selection.select(...filteredData);
      this.selection.selected.forEach((item) => {
        this.selectPaymentInstances.emit({
          paymentInstance: item,
          checked: true,
        });
      });
    }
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

  private mapPaymentInstances(row?: PaymentInstance) {
    return {
      paymentInstance: row,
      checked: this.selection.selected.some((item) => item.id === row?.id),
    };
  }

  private createPayInfoUnitForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      paymentInstances: this.formBuilder.array([]),
    });
  }

  getPreferredIban(partner: Partner) {
    return this.partnerService.getPreferredIban(partner.id);
  }

  getSelectedPartner(partner: Partner) {
    return this.partnerService.getPartnerByID(partner.id);
  }
}
