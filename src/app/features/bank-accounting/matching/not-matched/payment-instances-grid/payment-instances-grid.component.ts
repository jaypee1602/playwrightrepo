import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PageChangeEmit, PageInfo } from '@app/shared/grapql/graphql-types';
import { Categories, PaymentInstance, PaymentInstanceTypes, State } from '@app/shared/models';
import { InfoUnitService, PartnerService, UtilsService } from '@app/shared/services/local';
import { getPaymentInstanceIsLoading } from '@app/store/entities/paymentInstance';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit {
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

  @Output() public notPaidPaymentInstance = new EventEmitter<number | string>();

  @Output() public selectPaymentInstances = new EventEmitter<PaymentInstance[]>();

  @Output() displaySummary = new EventEmitter();

  @Input() public pageInfo: PageInfo;

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this.selection.clear();
      });
    }
  }

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstance>;

  public selection: SelectionModel<PaymentInstance>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public positiveAmount: boolean;

  public isLoading$: Observable<boolean> = null;

  public isDisplayed = false;

  readonly categories = Categories;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
    private partnerService: PartnerService,
    private infoUnitService: InfoUnitService,
  ) {
    this.isLoading$ = this.store.select(getPaymentInstanceIsLoading);
  }

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<PaymentInstance>(true, []);
  }

  public toggle(row: PaymentInstance): void {
    if (!this.isRowDisabled(row?.document?.category)) {
      this.selection.toggle(row);
      this.selectPaymentInstances.emit(this.selection.selected);
      this.positiveAmount = undefined;
      if (this.selection.selected.length !== 0) {
        this.positiveAmount = !this.utilsService.isCategoryNegativeAmount(row?.document?.category);
      }
    }
  }

  public getCategoryNumber(paymentInstance: PaymentInstance): string | number {
    return this.infoUnitService.isCategoryContract(paymentInstance?.document?.category)
      ? paymentInstance?.document?.contractNumber
      : paymentInstance?.document?.invoiceNumber;
  }

  public getPartnerNameById(partnerId: string): string {
    const partner = this.partnerService.getPartnerByID(partnerId);
    return partner?.company || '';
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

  public onNotPaidPaymentInstance(id: number | string): void {
    this.notPaidPaymentInstance.emit(id);
  }

  private getDisplayedColumns(): string[] {
    return ['select', 'partnerCompany', 'purpose', 'dueDate', 'category', 'type', 'totalDueAmount', 'action'];
  }

  public onDisplaySummary(documentId: string): void {
    this.displaySummary.emit(documentId);
  }

  public isRowDisabled(category: Categories) {
    if (this.selection.selected.length !== 0) {
      return this.positiveAmount
        ? this.utilsService.isCategoryNegativeAmount(category)
        : !this.utilsService.isCategoryNegativeAmount(category);
    }
    return false;
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }
}
