import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { NumberFilterMenuConfig, SelectFilterMenuConfig } from '@teal-ui';
import { map, Observable } from 'rxjs';
import { AccountSheetParams } from '../account-sheets.interface';
import { applyMixins } from './utils/mix';
import { AmountFilter, AmountFilterConfig } from './filters/amount.filter.mixin';
import { TaxTypeFilter, TaxTypeFilterConfig } from './filters/tax-type.filter.mixin';
import { positionToLineItem } from './utils/position-to-line-item';
import { VatTypeFilter, VatTypeFilterConfig } from './filters/vat-type.filter.mixin';
import { TypeFilter, TypeFilterConfig } from './filters/type.filter.mixin';
import { InvoiceNameFilter, InvoiceNameFilterConfig } from './filters/invoice-name.filter.mixin';

type JournalEntry = any;

export interface LineItem {
  index: number;
  entryId: string | number;
  id: string | number;
  status?: string;
  amount?: number;
  taxType?: string;
  vatType?: string;
  type?: string;
  contraAccount?: string;
  title?: string;
  invoiceNumber?: string;
  documentDate?: string;
  serviceDate?: string;
  preliminaryVatReturnDate?: string;
  costCenter1Id?: string;
  costCenter2Id?: string;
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

  displayedColumns: string[] = [
    'select',
    'status',
    'amount',
    'taxType',
    'vatType',
    'type',
    'contraAccount',
    'title',
    'invoiceNumber',
    'documentDate',
    'serviceDate',
    'preliminaryVatReturnDate',
    'costCenter1Id',
    'costCenter2Id',
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private queryParameter: QueryParameterService<AccountSheetParams>,
  ) {
    this.setQueryParameter(queryParameter);
  }

  filterAmount = AmountFilterConfig(this.translate, this.queryParameter);
  filterTaxType = TaxTypeFilterConfig(this.translate, this.queryParameter);
  filterVatType = VatTypeFilterConfig(this.translate, this.queryParameter);
  filterType = TypeFilterConfig(this.translate, this.queryParameter);
  filterInvoiceName = InvoiceNameFilterConfig(this.translate, this.queryParameter);

  setQueryParameter(_: QueryParameterService<any>) { }

  ngOnInit(): void {
    this.data
      .pipe(
        untilDestroyed(this),
        map((data) => data.map((entry, index) => positionToLineItem(entry, index))),
      )
      .subscribe((data: any[]) => {
        this.dataSource.data = data;
      });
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
}

applyMixins(AccountSheetsTableComponent, [
  AmountFilter<AccountSheetParams>,
  TaxTypeFilter<AccountSheetParams>,
  VatTypeFilter<AccountSheetParams>,
  TypeFilter<AccountSheetParams>,
  InvoiceNameFilter<AccountSheetParams>,
]);
