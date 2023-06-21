import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { merge, Subject } from 'rxjs';
import { MatSort } from '@angular/material/sort';
import { UtilsService } from '@app/core/services';
import {
  InformationUnit,
  PartnerType,
  RefObject,
  Category,
  FilterItemType,
  FilterType,
  Pageable,
} from '@app/core/models';
import { FilterSelectNames, FilterNames } from '@app/constants';
import { ActivatedRoute } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { MatPaginator } from '@angular/material/paginator';
import { tap } from 'rxjs/operators';

interface FilterValue {
  [FilterNames.category]?: string[];
  [FilterNames.partnerId]?: number[];
  [FilterNames.refObjectId]?: number[];
  [FilterNames.userId]?: number[];
  [FilterNames.statusId]?: number[];
}

@UntilDestroy()
@Component({
  selector: 'do-infounit-grid',
  templateUrl: './info-unit-grid.component.html',
  styleUrls: ['./info-unit-grid.component.scss'],
})
export class InfoUnitGridComponent implements OnInit, AfterViewInit {
  dataSource;

  displayedColumns = [
    'status',
    'previewColumn',
    'created',
    'partnerId',
    'category',
    'refObjectId',
    'userIds',
  ];

  @ViewChild('scrollMe') private myScrollContainer: ElementRef;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  selection = new SelectionModel<InformationUnit>(true, []);

  expandedElement: InformationUnit | null;

  _isSelection = false;

  _isPaused = false;

  _isPreview = true;

  selectedRowIndexes = [];

  filterSelectNames = FilterSelectNames;

  openChanges: Subject<string> = new Subject();

  filterNames = FilterNames;

  partnerType = PartnerType;

  _infoUnits: InformationUnit[];

  isSelectedInfoUnitSend = false;

  isShiftPressed = false;

  filterValues: FilterValue = {
    [FilterNames.category]: [],
    [FilterNames.partnerId]: [],
    [FilterNames.refObjectId]: [],
    [FilterNames.userId]: [],
    [FilterNames.statusId]: [],
  };

  selectedPartnerId: number;

  selectedRefObjectId: number;

  _refIdFromTransaction: number;

  _amountName: string;

  pageSizeOptions: number[] = [10, 20, 50];

  pageEvent: { pageIndex: number; pageSize: number };

  length: number;

  pageSize = 10;

  sortProperty;

  sortDirection;

  pageIndex: number;

  totalElements: number;

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }>();

  @Output() onFilter = new EventEmitter<FilterValue>();

  @Input() set refIdFromTransaction(refIdFromTransaction: number) {
    this._refIdFromTransaction = refIdFromTransaction;
  }

  @Input() selectedInformationUnit: InformationUnit;

  @Input() noTableFilter: boolean;

  @Input() isSelectionChecking = false;

  @Input() lazyMode = false;

  @Input() set informationUnits(informationUnits: InformationUnit[]) {
    // this.initTest(informationUnits || []);
    if (informationUnits) {
      this._infoUnits = [...informationUnits];
      this.initTable(this._infoUnits);
      this.scrollBottom(informationUnits);
    }
  }

  @Input() set filter(filter: { value: RefObject[]; name: FilterNames }) {
    if (filter) {
      this.handleFilter(filter.value, filter.name);
    } else if (this.dataSource) {
      this.dataSource.filter = '';
    }
    this.emitInfoUnits();
  }

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this.selectedRefObjectId = null;
        this.selectedPartnerId = null;
        this._refIdFromTransaction = null;
        this.selection.clear();
      });
    }
  }

  @Input() set amountName(amountName: string) {
    this._amountName = amountName;
    if (amountName) {
      this.displayedColumns = [
        'status',
        'created',
        'partnerId',
        'category',
        'refObjectId',
        'userIds',
        'amount',
      ];
    }
  }

  get amountName(): string {
    return this._amountName;
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Input() set isPreview(isPreview: boolean) {
    if (!isPreview) {
      this._isPreview = false;
      this.displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId', 'userIds'];
    }
  }

  @Input() set isPaused(isPaused: boolean) {
    if (isPaused) {
      this._isPaused = true;
      this.displayedColumns.push('pauseColumn');
    }
  }

  @Output() selectInfoUnit = new EventEmitter();

  @Output() selectMultipleInfoUnits = new EventEmitter();

  @Output() previewMode = new EventEmitter();

  @Output() selectInfoUnits = new EventEmitter();

  @ViewChild(MatSort) sort: MatSort;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly infoUnitFacadeService: InfoUnitFacadeService,
    private readonly utilsService: UtilsService,
  ) {
    this.pageIndex = route.snapshot.queryParams.page;
    this.pageSize = route.snapshot.queryParams.size;
    this.sortProperty = route.snapshot.queryParams.sort ? route.snapshot.queryParams.sort.split(',')[0] : '';
    this.sortDirection = route.snapshot.queryParams.sort ? route.snapshot.queryParams.sort.split(',')[1] : '';

    this.infoUnitFacadeService
      .getInfoUnitsPagination()
      .pipe(untilDestroyed(this))
      .subscribe((pagination: Pageable) => {
        this.totalElements = pagination?.totalElements;
        this.pageIndex = pagination?.currentPageNumber;
        this.pageSize = pagination?.pageSize;
      });
  }

  ngOnInit() {
    this.handleRoute();
  }

  ngAfterViewInit() {
    merge(this.sort.sortChange, this.paginator.page)
      .pipe(
        untilDestroyed(this),
        tap(() => {
          const sortProperty = this.sort.active === 'partnerId' ? 'partner_company' : this.sort.active;
          this.paginate.emit({
            page: this.paginator.pageIndex,
            size: this.paginator.pageSize,
            sortProperty,
            sortDirection: this.sort.direction,
          });
        }),
      )
      .subscribe();
  }

  onInfoUnitClickHandler(event: KeyboardEvent, infoUnit: InformationUnit): void {
    if (event.shiftKey && this.selectedInformationUnit && !this.selectedRowIndexes.includes(infoUnit.id)) {
      // this.isShiftPressed = true;
      // if (!this.isSelectedInfoUnitSend) {
      //   this.onMultipleInfoUnitsSelect(this.selectedInformationUnit);
      //   this.isSelectedInfoUnitSend = true;
      // }
      // this.onMultipleInfoUnitsSelect(infoUnit);
      // this.selectedRowIndexes.push(infoUnit.id);
    } else {
      this.isSelectedInfoUnitSend = false;
      this.selectInfoUnit.emit(infoUnit);
      this.toggle(infoUnit);
      this.selectedRowIndexes = [infoUnit.id];
    }
  }

  onMultipleInfoUnitsSelect(infoUnit: InformationUnit): void {
    this.selectMultipleInfoUnits.emit(infoUnit);
  }

  onInfoUnitSelect(infoUnit: InformationUnit): void {
    if (
      infoUnit.id !== (this.selectedInformationUnit && this.selectedInformationUnit.id) ||
      this.selectedRowIndexes.length > 1
    ) {
      this.selectInfoUnit.emit(infoUnit);
    }
  }

  scrollBottom(informationUnits: InformationUnit[]) {
    if (this.selectedInformationUnit) {
      const indexSelected = informationUnits.findIndex((item: InformationUnit) => {
        return item.id === this.selectedInformationUnit.id;
      });
      if (indexSelected === informationUnits.length - 1) {
        this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
      }
    }
  }

  onSetPreviewMode(infoUnit: InformationUnit): void {
    this.previewMode.emit(infoUnit);
  }

  initTable(infoUnits: InformationUnit[]): void {
    this.dataSource = new MatTableDataSource(infoUnits);

    // this.dataSource.filterPredicate = (infoUnit: InformationUnit, filter) =>
    //   !!filter.refObjectId &&
    //   (!filter.refObjectId.length || filter.refObjectId.includes(infoUnit.refObjectId)) &&
    //   !!filter.category &&
    //   (!filter.category.length || filter.category.includes(infoUnit.category)) &&
    //   !!filter.partnerId &&
    //   (!filter.partnerId.length || filter.partnerId.includes(infoUnit.partnerId)) &&
    //   !!filter.userId &&
    //   (!filter.userId.length || infoUnit.processingUserIds.some((id) => filter.userId.includes(id))) &&
    //   !!filter.statusId &&
    //   (!filter.statusId.length || this.utilsService.filterByStatus(infoUnit, filter.statusId));
    // if (!this.lazyMode) {
    //   this.dataSource.sort = this.sort;
    // }
    this.dataSource.filter = this.filterValues;
  }

  handleRoute(): void {
    if (this.route.snapshot.queryParams.statusId) {
      const filterName = FilterNames.statusId;
      const params = [];
      this.route.snapshot.queryParams.statusId.split(',').forEach((x) => {
        params.push({ id: x });
      });
      this.handleFilter(params, filterName);
    }
    if (this.route.snapshot.queryParams.userId) {
      const filterName = FilterNames.userId;
      const params = [];
      this.route.snapshot.queryParams.userId.split(',').forEach((x) => {
        params.push({ id: +x });
      });
      this.handleFilter(params, filterName);
    }
    if (this.route.snapshot.queryParams.refObjectId) {
      const filterName = FilterNames.refObjectId;
      const params = [];
      this.route.snapshot.queryParams.refObjectId.split(',').forEach((x) => {
        params.push({ id: +x });
      });
      this.handleFilter(params, filterName);
    }
    if (this.route.snapshot.queryParams.category) {
      const filterName = FilterNames.category;
      const params = [];
      this.route.snapshot.queryParams.category.split(',').forEach((x) => {
        params.push({ id: x });
      });
      this.handleFilter(params, filterName);
    }
    if (this.route.snapshot.queryParams.partnerId) {
      const filterName = FilterNames.partnerId;
      const params = [];
      this.route.snapshot.queryParams.partnerId.split(',').forEach((x) => {
        params.push(+x);
      });
      this.handleFilter(params, filterName);
    }
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    if (!this.dataSource) {
      return null;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (!this.dataSource) {
      return;
    }
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach((row) => this.selection.select(row));
    }
    this.emitInfoUnits();
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: InformationUnit): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  public toggle(row: InformationUnit): void {
    if (!this.selection.hasValue()) {
      this.selectedPartnerId = row.partnerId;
      this.selectedRefObjectId = row.refObjectId;
    }
    if (!this.checkInfoUnit(row) || !this.isSelectionChecking) {
      this.selection.toggle(row);
      this.emitInfoUnits();
    }
    if (!this.selection.selected.length) {
      this.selectedRefObjectId = null;
      this.selectedPartnerId = null;
    }
  }

  public checkInfoUnit(infoUnit: InformationUnit): boolean {
    if (!this._isSelection) {
      return null;
    }
    if (this.selection.hasValue()) {
      return this.selectedRefObjectId
        ? infoUnit.partnerId !== this.selectedPartnerId || infoUnit.refObjectId !== this.selectedRefObjectId
        : false;
    }
    if (this._refIdFromTransaction && !this.selection.hasValue()) {
      return infoUnit.refObjectId !== this._refIdFromTransaction;
    }
    return false;
  }

  public emitInfoUnits(): void {
    const infoUnitsSelected = this.selection.selected;
    const infoUnitsFiltered = this.dataSource && this.dataSource.filteredData;
    const infoUnits = this.utilsService.filterArrayByArray(infoUnitsSelected, infoUnitsFiltered);
    this.selectInfoUnits.emit(infoUnits);
  }

  public handleFilter(filters: FilterType, filterName: FilterNames, emit = false): void {
    let filterValue = [...filters];
    if (filterName === FilterNames.category && emit) {
      filterValue = filterValue.map((item: Category) => ({ ...item, id: item.name }));
    }

    if (!FilterNames.partnerId) {
      this.filterValues[filterName] = filterValue.map((item: FilterItemType) => item.id);
    } else {
      this.filterValues[filterName] = filterValue;
    }
    console.warn('filters', this.filterValues);
    if (emit) {
      this.onFilter.emit(this.filterValues);
    }
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some((item) => item && !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  public openSelect(name: string): void {
    this.openChanges.next(name);
  }
}
