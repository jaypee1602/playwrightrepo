import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { Categories, Paging, PaymentInstance, PaymentInstanceTypes, State } from '@app/shared/models';
import { merge, Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatSort } from '@angular/material/sort';
import { UtilsService } from '@app/shared/services/local';
import { tap } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { getPaymentInstanceIsLoading } from '@app/store/entities/paymentInstance';
import { Store } from '@ngrx/store';

@UntilDestroy()
@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit, AfterViewInit {
  @Input() set paymentInstances(paymentInstancesInput: PaymentInstance[]) {
    if (!paymentInstancesInput || paymentInstancesInput.length === 0) {
      this.isDisplayed = false;
      this.dataSource = new MatTableDataSource<PaymentInstance>([]);
      return;
    }

    const filteredPaymentInstances = paymentInstancesInput.filter((instance) => instance.status === 'PAID');
    this.isDisplayed = filteredPaymentInstances.length > 0;
    this.dataSource = new MatTableDataSource<PaymentInstance>(filteredPaymentInstances);
    this.reSelectTable(filteredPaymentInstances);
  }

  @Output() public notPaidPaymentInstance = new EventEmitter<number>();

  @Output() public selectPaymentInstances = new EventEmitter<PaymentInstance[]>();

  @Output() displaySummary = new EventEmitter();

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this.selection.clear();
      });
    }
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(paging.totalElements, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }>();

  @ViewChild(MatSort) sort: MatSort;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstance>;

  public selection: SelectionModel<PaymentInstance>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public positiveAmount: boolean;

  public length: number;

  public pageSize = 20;

  public pageIndex: number;

  public pageSizeOptions: number[] = [10, 20];

  public isLoading$: Observable<boolean> = null;

  public isDisplayed = false;

  readonly categories = Categories;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
  ) {
    this.isLoading$ = this.store.select(getPaymentInstanceIsLoading);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<PaymentInstance>(true, []);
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

  public toggle(row: PaymentInstance): void {
    if (!this.isRowDisabled(row.informationUnitCategory)) {
      this.selection.toggle(row);
      this.selectPaymentInstances.emit(this.selection.selected);
      this.positiveAmount = undefined;
      if (this.selection.selected.length !== 0) {
        this.positiveAmount = !this.utilsService.isCategoryNegativeAmount(row.informationUnitCategory);
      }
    }
  }

  public reSelectTable(payments: PaymentInstance[]) {
    if (this.selection) {
      const itemsToAdd = payments.filter((item) => {
        const foundItem = this?.selection?.selected.find((selectedItem) => selectedItem.id === item.id);
        if (foundItem) {
          this.selection.deselect(foundItem);
          return item;
        }
        return false;
      });
      this.selection.select(...itemsToAdd);
    }
  }

  public onNotPaidPaymentInstance(id: number): void {
    this.notPaidPaymentInstance.emit(id);
  }

  private getDisplayedColumns(): string[] {
    return ['select', 'partnerCompany', 'purpose', 'dueDate', 'category', 'type', 'totalDueAmount', 'action'];
  }

  public setPagination(length: number, pageIndex: number, pageSize: number): void {
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    this.displaySummary.emit(paymentInstance);
  }

  public isRowDisabled(category: string) {
    if (this.selection.selected.length !== 0) {
      return this.positiveAmount
        ? this.utilsService.isCategoryNegativeAmount(category)
        : !this.utilsService.isCategoryNegativeAmount(category);
    }
    return false;
  }

  public isNegativeAmount(informationUnitCategory) {
    return this.utilsService.isNegativeAmount(informationUnitCategory);
  }
}
