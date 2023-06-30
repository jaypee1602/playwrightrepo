import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import {
  Categories,
  Pageable,
  Paging,
  PaymentInstance,
  PaymentInstanceTypes,
  PaymentInstanceWithInfoUnit,
} from '@app/core/models';
import { merge, Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatSort } from '@angular/material/sort';
import { UtilsService } from '@app/core/services';
import { startWith, tap } from 'rxjs/operators';
import { MatPaginator } from '@angular/material/paginator';
import { getPaymentInstanceIsLoading, getPaymentsIsLoading } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@UntilDestroy()
@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() public paymentInstances: PaymentInstanceWithInfoUnit[];

  @Output() public notPaidPaymentInstance = new EventEmitter<number>();

  @Output() public selectPaymentInstances = new EventEmitter<PaymentInstanceWithInfoUnit[]>();

  @Output() displaySummary = new EventEmitter();

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this.selection.clear();
      });
    }
  }

  @Input() set paging(paging: Pageable) {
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

  public dataSource: MatTableDataSource<PaymentInstanceWithInfoUnit>;

  public selection: SelectionModel<PaymentInstanceWithInfoUnit>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public positiveAmount: boolean;

  public length: number;

  public pageSize = 20;

  public pageIndex: number;

  public pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  public isLoading$: Observable<boolean> = null;

  readonly categories = Categories;

  constructor(private utilsService: UtilsService, private store: Store<State>) {
    this.isLoading$ = this.store.select(getPaymentInstanceIsLoading);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<PaymentInstanceWithInfoUnit>(true, []);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.paymentInstances) {
      this.dataSource = new MatTableDataSource<any>(this.paymentInstances);

      // this.dataSource.sortingDataAccessor = (item, property) => {
      //   switch (property) {
      //     case this.displayedColumns[4]:
      //       return item.infoUnit.category;
      //     default:
      //       return item[property];
      //   }
      // };
      this.reSelectTable(this.paymentInstances);
      // this.dataSource.sort = this.sort;
    }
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

  public toggle(row: PaymentInstanceWithInfoUnit): void {
    if (!this.isRowDisabled(row.infoUnit.category)) {
      this.selection.toggle(row);
      this.selectPaymentInstances.emit(this.selection.selected);
      this.positiveAmount = undefined;
      if (this.selection.selected.length !== 0) {
        this.positiveAmount = !this.utilsService.isCategoryNegativeAmount(row.infoUnit.category);
      }
    }
  }

  public reSelectTable(payments: PaymentInstanceWithInfoUnit[]) {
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
    return [
      'select',
      'informationUnit_partner_company',
      'purpose',
      'dueDate',
      'category',
      'type',
      'totalDueAmount',
      'action',
    ];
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
    return (
      informationUnitCategory === Categories.CREDIT_CONTRACT ||
      informationUnitCategory === Categories.INCOMING_INVOICE
    );
  }
}
