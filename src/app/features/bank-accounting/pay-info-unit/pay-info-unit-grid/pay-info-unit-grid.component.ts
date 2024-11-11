import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import {
  PageChangeEmit,
  PaymentInstanceGraphql,
  PaymentInstanceOrderBy,
  PaymentInstanceStatus,
  PaymentInstanceType,
  Partner,
} from '@app/shared/grapql/graphql-types';
import { PageInfo } from '@app/shared/grapql/graphql-types/general.type.type';
import { PartnerGraphqlService } from '@app/shared/services/graphql/partner.graphql.service';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit-grid',
  templateUrl: './pay-info-unit-grid.component.html',
  styleUrls: ['./pay-info-unit-grid.component.scss'],
})
export class PayInfoUnitGridComponent implements OnInit {
  public dataSource: MatTableDataSource<PaymentInstanceGraphql>;

  public selection: SelectionModel<PaymentInstanceGraphql>;

  public tableForm: FormGroup;

  protected readonly paymentInstanceOrderBy = PaymentInstanceOrderBy;

  public displayedColumns = [
    'select',
    PaymentInstanceOrderBy.DUE_DATE,
    PaymentInstanceOrderBy.STATUS,
    PaymentInstanceOrderBy.PARTNER,
    PaymentInstanceOrderBy.DOCUMENT_ID,
    PaymentInstanceOrderBy.TYPE,
    PaymentInstanceOrderBy.AMOUNT,
    'action',
  ];

  public headingDate = '';

  public paymentInstanceTypes: typeof PaymentInstanceType;

  public paymentStatusTypes: typeof PaymentInstanceStatus;

  public length: number;

  public pageSize = 1;

  public pageIndex: number;

  public pageSizeOptions: number[] = [10, 20];

  public isLoading$: Observable<boolean> = null;

  public pageInfo: PageInfo;

  @Input() matSortActive: string;

  @Input() sortDirection: string;

  @Input() set groupData(group: {
    date: string;
    paymentInstances: PaymentInstanceGraphql[];
    sortData: Sort;
  }) {
    if (group?.paymentInstances && group?.paymentInstances.length) {
      this.headingDate = group.date;
      this.initTable(group?.paymentInstances);
    }
  }

  @Input() set pagination(pageInfo: PageInfo) {
    this.pageInfo = pageInfo;
  }

  @Input() selectedPayments: PaymentInstanceGraphql[] = [];

  @Output() public selectPaymentInstances = new EventEmitter<{
    paymentInstance: PaymentInstanceGraphql;
    checked: boolean;
  }>();

  @Output() public revokePaymentInstanceApproval = new EventEmitter<number>();

  @Output() public payPaymentInstance = new EventEmitter<number>();

  @Output() public displaySummary = new EventEmitter<number>();

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  @Output() sortChange = new EventEmitter<Sort>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(
    private formBuilder: FormBuilder,
    private partnerGraphqlService: PartnerGraphqlService,
  ) {
    this.tableForm = this.createPayInfoUnitForm(this.formBuilder);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceType;
    this.paymentStatusTypes = PaymentInstanceStatus;
    this.selection = new SelectionModel(
      true,
      this.dataSource?.data.filter((x) => this.selectedPayments.some((t) => t.id === x.id)),
    );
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
    if (row.status !== this.paymentStatusTypes.IN_PAYMENT) {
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
      (item: PaymentInstanceGraphql) =>
        (item.status as PaymentInstanceStatus) !== this.paymentStatusTypes.IN_PAYMENT,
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
        (item: PaymentInstanceGraphql) =>
          (item.status as PaymentInstanceStatus) !== this.paymentStatusTypes.IN_PAYMENT,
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
      purpose: [paymentInstance.document.invoiceNumber],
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

  private mapPaymentInstances(row?: PaymentInstanceGraphql) {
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
    return this.partnerGraphqlService.getPreferredIban(partner?.id);
  }

  getSelectedPartner(partner: Partner) {
    return this.partnerGraphqlService.getPartnerByID(partner?.id);
  }

  announceSortChange($event: Sort) {
    this.sortChange.emit($event);
  }
}
