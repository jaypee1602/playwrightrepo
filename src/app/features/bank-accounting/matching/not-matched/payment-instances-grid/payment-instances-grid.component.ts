import { SelectionModel } from '@angular/cdk/collections';
import { Component, computed, EventEmitter, input, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PageChangeEmit, PageInfo } from '@app/shared/grapql/graphql-types';
import {
  Categories,
  CategoriesToTranslate,
  PaymentAccountType,
  PaymentInstance,
  PaymentInstanceTypes,
  PaymentsTableFilter,
} from '@app/shared/models';
import { InfoUnitService, UtilsService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject } from 'rxjs';
import { FilterSelectNames } from '@app/shared/constants';
import { MatSort, Sort } from '@angular/material/sort';
import { PartnerGraphqlService } from '@app/shared/services/graphql/partner.graphql.service';

@UntilDestroy()
@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit {
  @Input() set paymentInstances(paymentsInstance: PaymentInstance[]) {
    if (paymentsInstance) {
      this.dataSource = new MatTableDataSource<PaymentInstance>(paymentsInstance);
      this.reSelectTable(paymentsInstance);
    } else {
      this.dataSource = new MatTableDataSource<PaymentInstance>([]);
      this.reSelectTable([]);
    }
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

  @Input() isLoading = false;

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  @Output() sortChange = new EventEmitter<Sort>();

  @Output() filterChange = new EventEmitter<PaymentsTableFilter>();

  protected categories = [
    Categories.INCOMING_INVOICE,
    Categories.OUTGOING_INVOICE,
    Categories.COST_CONTRACT,
    Categories.REVENUE_CONTRACT,
    Categories.IMPORTANT_DOCUMENT,
  ];

  protected readonly PaymentAccountType = PaymentAccountType;

  protected categoriesToTranslate = CategoriesToTranslate;

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstance>;

  public selection: SelectionModel<PaymentInstance>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public positiveAmount: boolean;

  @ViewChild(MatSort) sort: MatSort;

  public queryParams = input<PaymentsTableFilter>();

  public queryParamCategoryIdsAsArray = computed(() =>
    this.normalizeToArray(this.queryParams()?.piCategoryIds),
  );

  public queryParamPartnerIdsAsArray = computed(() =>
    this.normalizeToArray(this.queryParams()?.piPartnerIds),
  );

  constructor(
    private utilsService: UtilsService,
    private infoUnitService: InfoUnitService,
    private partnerGraphqlService: PartnerGraphqlService,
  ) {}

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
      if (this.selection.selected?.length !== 0) {
        this.positiveAmount = !this.utilsService.isCategoryNegativeAmount(row?.document?.category);
      }
    }
  }

  public getCategoryNumber(paymentInstance: PaymentInstance): string | number {
    return this.infoUnitService.isCategoryContract(paymentInstance?.document?.category)
      ? paymentInstance?.document?.contractNumber
      : paymentInstance?.document?.invoiceNumber;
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

  private normalizeToArray<T>(value: T | T[]): T[] {
    if (Array.isArray(value)) return value;
    return value !== undefined && value !== null ? [value] : [];
  }

  public onNotPaidPaymentInstance(id: number | string): void {
    this.notPaidPaymentInstance.emit(id);
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'PARTNER',
      'DOCUMENT_ID',
      'DUE_DATE',
      'category',
      'type',
      'BANK_ACCOUNT',
      'AMOUNT',
      'action',
    ];
  }

  public onDisplaySummary(documentId: string): void {
    this.displaySummary.emit(documentId);
  }

  public isRowDisabled(category: Categories) {
    if (this.selection.selected?.length !== 0) {
      return this.positiveAmount
        ? this.utilsService.isCategoryNegativeAmount(category)
        : !this.utilsService.isCategoryNegativeAmount(category);
    }
    return false;
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }

  protected readonly filterSelectNames = FilterSelectNames;

  announceSortChange($event: Sort) {
    this.sortChange.emit($event);
  }

  categoryFilter(piCategoryIds: string[]) {
    this.filterChange.emit({ piCategoryIds });
  }

  partnerFilter(piPartnerIds: string[]) {
    this.filterChange.emit({ piPartnerIds });
  }

  documentInvoiceNumberFilter(piDocumentInvoiceNumber: string): void {
    this.filterChange.emit({ piDocumentInvoiceNumber });
  }

  totalDueAmountFilter(piTotalDueAmount: string): void {
    this.filterChange.emit({ piTotalDueAmount: +piTotalDueAmount || null });
  }
}
