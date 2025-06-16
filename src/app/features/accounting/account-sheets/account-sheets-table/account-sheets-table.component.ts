import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { TealUISort } from '@teal-ui';
import { FilterMenuConfig } from 'projects/teal-ui/src/lib/components/composite/filter-menu/filter-menu.interface';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { AccountSheetParams, JournalEntryOrderBy } from '../account-sheets.interface';
import { CostCenterNew } from '../account-sheets.queries';
import { defaultParams } from '../default-parameters';
import { AmountFilter, AmountFilterConfig } from './filters/amount.filter.mixin';
import { DocumentDateFilter, DocumentDateFilterConfig } from './filters/document-date.filter.mixin';
import { InvoiceNameFilter, InvoiceNameFilterConfig } from './filters/invoice-name.filter.mixin';
import { ServiceDateFilter, ServiceDateFilterConfig } from './filters/service-date.filter.mixin';
import { TaxQuotaFilter, TaxQuotaFilterConfig } from './filters/tax-quota.filter.mixin';
import { TaxTypeFilter, TaxTypeFilterConfig } from './filters/tax-type.filter.mixin';
import { TypeFilter, TypeFilterConfig } from './filters/type.filter.mixin';
import { UstvaDateFilter, UstvaDateFilterConfig } from './filters/ustva-date.filter.mixin';
import { applyMixins } from './utils/mix';
import { positionToLineItem } from './utils/position-to-line-item';
import { FilterMenuConfig } from 'projects/teal-ui/src/lib/components/composite/filter-menu/filter-menu.interface';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JournalEntry = any;

export interface LineItem {
  index: number;
  entryId: string | number;
  id: string | number;
  status?: string;
  amount?: number;
  taxType?: string;
  taxDeductionQuota?: number;
  vatType?: string;
  type?: string;
  contraAccount?: string;
  title?: string;
  invoiceNumber?: string;
  documentDate?: string;
  serviceDate?: {
    end: string | boolean;
    start: string;
  };
  preliminaryVatReturnDate?: string;
  costCenter1?: CostCenterNew;
  costCenter2?: CostCenterNew;
}

@UntilDestroy()
@Component({
  selector: 'do-account-sheets-table',
  styleUrl: 'account-sheets-table.component.scss',
  templateUrl: 'account-sheets-table.component.html',
})
export class AccountSheetsTableComponent implements OnInit {
  @Input()
  selection: (string | number)[];

  @Input()
  data: Observable<JournalEntry[]>;

  @Output()
  itemSelected = new EventEmitter<LineItem[]>();

  @Output()
  itemDeselect = new EventEmitter<LineItem[]>();

  dataSource: MatTableDataSource<LineItem> = new MatTableDataSource<LineItem>();

  emptyData$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  sortedDirection = TealUISort.Ascending;
  sortedKey = defaultParams.sortBy;

  displayedColumns: string[] = [
    'select',
    'status',
    'amount',
    'taxType',
    'vatType',
    'type',
    'contraAccount',
    'invoiceNumber',
    'documentDate',
    'serviceDate',
    'preliminaryVatReturnDate',
    'costCenter1',
    'costCenter2',
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private queryParameter: QueryParameterService<AccountSheetParams>,
  ) {
    this.setQueryParameter(queryParameter);

    this.sortedKey = queryParameter.getParam('sortBy') ?? defaultParams.sortBy;
    this.sortedDirection =
      queryParameter.getParam('sortDirection') === PageOrder.Ascending
        ? TealUISort.Ascending
        : TealUISort.Descending;

    queryParameter.listen('sortBy', 'sortDirection').pipe(
      untilDestroyed(this),
      map((params) => {
        this.sortedKey = params.sortBy;
        this.sortedDirection =
          params.sortDirection === PageOrder.Ascending ? TealUISort.Ascending : TealUISort.Descending;
      }),
    );
  }

  // setQueryParameter is required for the mixin to work
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-empty-function, @typescript-eslint/no-explicit-any
  setQueryParameter(_: QueryParameterService<any>) {}

  protected filterAmount: FilterMenuConfig;
  protected filterTaxType: FilterMenuConfig;
  protected filterTaxQuota: FilterMenuConfig;
  protected filterType: FilterMenuConfig;
  protected filterInvoiceName: FilterMenuConfig;
  protected filterDocumentDate: FilterMenuConfig;
  protected filterServiceDate: FilterMenuConfig;
  protected filterUstvaDate: FilterMenuConfig;

  ngOnInit(): void {
    this.data
      .pipe(
        untilDestroyed(this),
        map((data) => data.map((entry, index) => positionToLineItem(entry, index))),
      )
      .subscribe((data: LineItem[]) => {
        this.dataSource.data = data;
        this.emptyData$.next(data.length === 0);
      });

    // Filter
    this.filterAmount = AmountFilterConfig(this.translate, this.queryParameter);
    this.filterTaxType = TaxTypeFilterConfig(this.translate, this.queryParameter);
    this.filterTaxQuota = TaxQuotaFilterConfig(this.translate, this.queryParameter);
    this.filterType = TypeFilterConfig(this.translate, this.queryParameter);
    this.filterInvoiceName = InvoiceNameFilterConfig(this.translate, this.queryParameter);
    this.filterDocumentDate = DocumentDateFilterConfig(this.translate, this.queryParameter);
    this.filterServiceDate = ServiceDateFilterConfig(this.translate, this.queryParameter);
    this.filterUstvaDate = UstvaDateFilterConfig(this.translate, this.queryParameter);
  }

  isSelected(e: LineItem) {
    return this.selection.some((id) => id === e.id);
  }

  isAllOnPageSelected() {
    const idsOnPage = this.dataSource.data.map((item) => item.id);
    return idsOnPage.every((id) => this.selection.includes(id));
  }

  isOnOtherPageSelected() {
    const idsOnPage = this.dataSource.data.map((item) => item.id);
    const idsOnOtherPage = this.selection.filter((id) => !idsOnPage.includes(id));
    return idsOnOtherPage.length > 0;
  }

  toggleRow(e: LineItem) {
    const selected = this.isSelected(e);
    if (selected) {
      this.itemDeselect.emit([e]);
    } else {
      this.itemSelected.emit([e]);
    }
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllOnPageSelected()) {
      this.itemDeselect.emit(this.dataSource.data);
    } else {
      this.itemSelected.emit(this.dataSource.data);
    }
  }

  /**
   * Opens the bookings modal for the line item
   * @param e {LineItem} the line item to display
   */
  onClick(e: LineItem) {
    this.router.navigate([{ outlets: { modal: ['bookings', e.entryId] } }], {
      relativeTo: this.route,
      queryParamsHandling: 'preserve',
      state: {
        title: this.translate.instant('basicEntities.booking'),
        close: this.translate.instant('actions.close'),
      },
    });
  }

  filteredBy(...names: (keyof AccountSheetParams)[]) {
    return names.some((name) => {
      const p = this.queryParameter.getParam(name);
      return p !== undefined && p !== null && p !== '';
    })
      ? 'filtered'
      : '';
  }

  sortBy(value: JournalEntryOrderBy, direction: TealUISort) {
    this.queryParameter.setParams({
      sortBy: value,
      sortDirection: direction === TealUISort.Ascending ? PageOrder.Ascending : PageOrder.Descending,
      cursor: defaultParams.cursor,
      pageType: defaultParams.pageType,
    });
  }
}

applyMixins(AccountSheetsTableComponent, [
  AmountFilter,
  TaxTypeFilter,
  TaxQuotaFilter,
  TypeFilter,
  InvoiceNameFilter,
  DocumentDateFilter,
  ServiceDateFilter,
  UstvaDateFilter,
]);
