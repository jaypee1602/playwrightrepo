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
  PaymentInstance,
  PaymentInstanceTypes,
  PaymentInstanceWithInfoUnit,
} from '@app/core/models';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatSort } from '@angular/material/sort';
import { UtilsService } from '@app/core/services';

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

  @ViewChild(MatSort) sort: MatSort;

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstanceWithInfoUnit>;

  public selection: SelectionModel<PaymentInstanceWithInfoUnit>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public positiveAmount: boolean;

  readonly categories = Categories;

  constructor(private utilsService: UtilsService) {}

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<PaymentInstanceWithInfoUnit>(true, []);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.paymentInstances) {
      this.dataSource = new MatTableDataSource<any>(this.paymentInstances);

      this.dataSource.sortingDataAccessor = (item, property) => {
        switch (property) {
          case this.displayedColumns[4]:
            return item.infoUnit.category;
          default:
            return item[property];
        }
      };
      this.reSelectTable(this.paymentInstances);
      this.dataSource.sort = this.sort;
    }
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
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
    const itemsToAdd = payments.filter((item) => {
      const foundItem = this.selection.selected.find((selectedItem) => selectedItem.id === item.id);
      if (foundItem) {
        this.selection.deselect(foundItem);
        return item;
      }
      return false;
    });
    this.selection.select(...itemsToAdd);
  }

  public onNotPaidPaymentInstance(id: number): void {
    this.notPaidPaymentInstance.emit(id);
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'partnerCompany',
      'purpose',
      'dueDate',
      'infoUnit.category',
      'type',
      'totalDueAmount',
      'action',
    ];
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

  public isNegativeAmount(informationUnitCategory) {
    return (
      informationUnitCategory === Categories.CREDIT_CONTRACT ||
      informationUnitCategory === Categories.INCOMING_INVOICE
    );
  }
}
