import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import {MatTableDataSource} from '@angular/material';
import {Subject, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {MatSort} from '@angular/material/sort';
import {getCreditorsAll, getDebtorsAll, getRefObjectsAll} from '@app/core/entities';
import {UtilsService} from '@app/core/services';
import {InformationUnit, Partner, RefObject, FilterSelectNames, FilterNames, PartnerType} from '@app/core/models';
import {CATEGORIES_LABELS} from '@app/constants';

@Component({
  selector: 'do-infounit-grid',
  templateUrl: './info-unit-grid.component.html',
  styleUrls: ['./info-unit-grid.component.scss'],
})
export class InfoUnitGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['status', 'previewColumn', 'created', 'partnerId', 'category', 'refObjectId'];
  selection = new SelectionModel<any>(true, []);
  _isSelection = false;
  _isDeletable = false;
  _isPreview = true;
  creditors: Partner[] = [];
  debtors: Partner[] = [];
  selectedRowIndexes = [];
  filterSelectNames = FilterSelectNames;
  openChanges: Subject<any> = new Subject();
  filterNames = FilterNames;
  partnerType = PartnerType;
  _infoUnits: InformationUnit[];
  selectedId: number;
  isSelectedInfoUnitSend = false;
  refObjects: RefObject[] = [];

  filterValues = {
    [FilterNames.category]: [],
    [FilterNames.partnerId]: [],
    [FilterNames.refObjectId]: []
  };

  private subscription: Subscription = new Subscription();

  @Input() selectedInformationUnit: InformationUnit;

  @Input() noTableFilter: boolean;

  @Input() set informationUnits(informationUnits) {
    if (informationUnits) {
      this._infoUnits = informationUnits;
      this.initTable(informationUnits);
      if (this.selectedId) {
        this.setSelection();
      }
    }
  }

  @Input() set filter(filter) {
    if (filter) {
      this.handleFilter(filter.value, filter.name);
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
    this.emitInfoUnits();
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns = ['select', 'status', 'created', 'partnerId', 'category', 'refObjectId'];
    }
  }

  @Input() set selected(selectedId) {
    if (selectedId) {
      this.selectedId = selectedId;
      if (this._infoUnits && this._infoUnits.length) {
        this.setSelection();
      }
    }
  }

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection.subscribe(() => this.selection.clear());
    }
  }

  @Input() set isPreview(isPreview: boolean) {
    if (!isPreview) {
      this._isPreview = false;
      this.displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId'];
    }
  }

  @Input() set isDeletable(isDeletable: boolean) {
    if (isDeletable) {
      this._isDeletable = true;
      this.displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId', 'deleteColumn'];
    }
  }

  @Output() selectInfoUnit = new EventEmitter();
  @Output() selectMultipleInfoUnits = new EventEmitter();
  @Output() previewMode = new EventEmitter();
  @Output() onSelectInfoUnits = new EventEmitter();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>
  ) {
    const creditorsSubscription = this.store.select(getCreditorsAll).subscribe(creditors => {
      this.creditors = creditors;
    });
    const debtorsSubscription = this.store.select(getDebtorsAll).subscribe(debtors => {
      this.debtors = debtors;
    });
    const refObjectsSubscription = this.store.select(getRefObjectsAll).subscribe(refObjects => {
      this.refObjects = refObjects;
    });
    this.subscription.add(creditorsSubscription).add(debtorsSubscription).add(refObjectsSubscription);
  }

  ngOnInit() {
  }

  onInfoUnitClickHandler(event, infoUnit: InformationUnit) {
    if (event.shiftKey && this.selectedInformationUnit && !this.selectedRowIndexes.includes(infoUnit.id)) {
      if (!this.isSelectedInfoUnitSend) {
        this.onMultipleInfoUnitsSelect(this.selectedInformationUnit);
        this.isSelectedInfoUnitSend = true;
      }
      this.onMultipleInfoUnitsSelect(infoUnit);
      this.selectedRowIndexes.push(infoUnit.id);
    } else {
      this.isSelectedInfoUnitSend = false;
      this.onInfoUnitSelect(infoUnit);
      this.toggle(infoUnit);
      this.selectedRowIndexes = [infoUnit.id];
    }
  }

  onMultipleInfoUnitsSelect(infoUnit: InformationUnit) {
    this.selectMultipleInfoUnits.emit(infoUnit);
  }

  onInfoUnitSelect(infoUnit: InformationUnit) {
    if (
      infoUnit.id !== (this.selectedInformationUnit && this.selectedInformationUnit.id)
      || this.selectedRowIndexes.length > 1
    ) {
      this.selectInfoUnit.emit(infoUnit);
    }
  }

  onSetPreviewMode(infoUnit: InformationUnit) {
    this.previewMode.emit(infoUnit);
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (infoUnit, filter) => {
      return (!!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.includes(infoUnit.refObjectId)))
        && (!!filter.category && (!filter.category.length || filter.category.includes(infoUnit.category)))
        && (!!filter.partnerId && (!filter.partnerId.length || filter.partnerId.includes(infoUnit.creditorId) ||
          filter.partnerId.includes(infoUnit.debtorId)));
    };
    this.dataSource.sort = this.sort;
  }

  statusRenderer(status) {
    switch (status) {
      case 50:
        return 'cloud_queue';
      case 100:
        return 'error_outline';
      case 150:
        return 'check';
      case 200:
        return 'panorama_fish_eye';
      case 300:
        return 'stars';
      case 400:
        return 'verified_user';
      case 500:
        return 'attach_money';
      default:
        return '';
    }
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  getPartnerName(id, partnerType) {
    return partnerType === PartnerType.creditors ?
      this.utilsService.getPartnerName(id, this.creditors) : this.utilsService.getPartnerName(id, this.debtors);
  }

  getCategoryLabel(category) {
    return CATEGORIES_LABELS[category] || '';
  }

  stringToDateFormatter(date: string): string {
    return this.utilsService.stringToDateFormatter(date);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    if (!this.dataSource) {
      return;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (!this.dataSource) {
      return;
    }
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
    this.emitInfoUnits();
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  toggle(row) {
    this.selection.toggle(row);
    this.emitInfoUnits();
  }

  deleteInfoUnit(infoUnit) {
  }

  emitInfoUnits() {
    const infoUnitsSelected = this.selection.selected;
    const infoUnitsFiltered = this.dataSource.filteredData;
    const infoUnitIds = this.utilsService.filterArrayByArray(infoUnitsSelected, infoUnitsFiltered).map(item => item.id);
    this.onSelectInfoUnits.emit(infoUnitIds);
  }

  handleFilter(filterValue, filterName) {
    if (filterName === FilterNames.category) {
      filterValue.forEach(item => item.id = item.name);
    }
    this.filterValues[filterName] = filterValue.map(item => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some(item => !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  openSelect(name) {
    this.openChanges.next(name);
  }

  setSelection() {
    const selectedInfoUnit = this._infoUnits.find(item => item.id === this.selectedId);
    this.selection = new SelectionModel<any>(true, [selectedInfoUnit]);
    this.onSelectInfoUnits.emit([this.selectedId]);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
