import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import {MatTableDataSource} from '@angular/material';
import {Subject, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {MatSort} from '@angular/material/sort';
import {getPartnersAll, getRefObjectsAll, getUsersAll} from '@app/core/entities';
import {UtilsService} from '@app/core/services';
import {InformationUnit, Partner, RefObject, FilterSelectNames, FilterNames, PartnerType, User} from '@app/core/models';
import {CATEGORIES_LABELS, TASK_STATUSES} from '@app/constants';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'do-infounit-grid',
  templateUrl: './info-unit-grid.component.html',
  styleUrls: ['./info-unit-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class InfoUnitGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['status', 'previewColumn', 'created', 'partnerId', 'category', 'refObjectId', 'userIds'];
  selection = new SelectionModel<any>(true, []);
  _isSelection = false;
  _isDeletable = false;
  _isAmount = false;
  _isPaused = false;
  _isExpanded = false;
  _isPreview = true;
  refObjects: RefObject[] = [];
  partners: Partner[] = [];
  users: User[] = [];
  selectedRowIndexes = [];
  filterSelectNames = FilterSelectNames;
  openChanges: Subject<any> = new Subject();
  filterNames = FilterNames;
  partnerType = PartnerType;
  _infoUnits: InformationUnit[];
  selectedId: number;
  isSelectedInfoUnitSend = false;

  filterValues = {
    [FilterNames.category]: [],
    [FilterNames.partnerId]: [],
    [FilterNames.refObjectId]: [],
    [FilterNames.userId]: [],
    [FilterNames.statusId]: []
  };

  private subscription: Subscription = new Subscription();

  @Input() selectedInformationUnit: InformationUnit;

  @Input() noTableFilter: boolean;

  @Input() set informationUnits(informationUnits) {
    if (informationUnits) {
      this._infoUnits = [...informationUnits];
      this.clearPurpose(this._infoUnits);
      this.initTable(this._infoUnits);
      this.handleRoute();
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

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection.subscribe(() => this.selection.clear());
    }
  }

  @Input() set isAmount(isAmount: boolean) {
    if (isAmount) {
      this._isAmount = true;
      this.displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId', 'userIds', 'amount'];
    }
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

  @Input() set isDeletable(isDeletable: boolean) {
    if (isDeletable) {
      this._isDeletable = true;
      this.displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId', 'userIds', 'deleteColumn'];
    }
  }

  @Input() set isPaused(isPaused: boolean) {
    if (isPaused) {
      this._isPaused = true;
      this.displayedColumns.push('pauseColumn');
    }
  }

  @Input() set isExpanded(isExpanded: boolean) {
    if (isExpanded) {
      this._isExpanded = true;
      this.displayedColumns.push('editColumn');
    }
  }

  @Output() selectInfoUnit = new EventEmitter();
  @Output() selectMultipleInfoUnits = new EventEmitter();
  @Output() previewMode = new EventEmitter();
  @Output() onSelectInfoUnits = new EventEmitter();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private route: ActivatedRoute,
    private utilsService: UtilsService,
    private store: Store<State>
  ) {
    const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => {
      this.partners = partners;
    });
    const refObjectsSubscription = this.store.select(getRefObjectsAll).subscribe(refObjects => {
      this.refObjects = refObjects;
    });
    const usersSubscription = this.store.select(getUsersAll).subscribe(users => {
      this.users = users;
    });
    this.subscription.add(partnersSubscription).add(refObjectsSubscription).add(usersSubscription);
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
      this.selectInfoUnit.emit(infoUnit);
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

  initTable(infoUnits) {
    this.dataSource = new MatTableDataSource<any>(infoUnits);
    this.dataSource.filterPredicate = (infoUnit, filter) => {
      return (!!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.includes(infoUnit.refObjectId)))
        && (!!filter.category && (!filter.category.length || filter.category.includes(infoUnit.category)))
        && (!!filter.partnerId && (!filter.partnerId.length || filter.partnerId.includes(infoUnit.partnerId)))
        && (!!filter.userId && (!filter.userId.length || infoUnit.processingUserIds.some(id => filter.userId.includes(id))))
        && (!!filter.statusId && (!filter.statusId.length || this.utilsService.filterByStatus(infoUnit, filter.statusId)));
    };
    this.dataSource.sort = this.sort;
  }

  handleRoute() {
    const routeSubscription = this.route.queryParams.subscribe(params => {
      if (params.userId) {
        const filterName = FilterNames.userId;
        this.handleFilter([{id: +params.userId}], filterName);
      }
      if (params.status) {
        const filterName = FilterNames.statusId;
        const status = params.status;
        if (status === TASK_STATUSES.preAscertainment) {
          this.handleFilter([{id: 50}, {id: 150}], filterName);
        } else if (status === TASK_STATUSES.ascertainment) {
          this.handleFilter([{id: 200}], filterName);
        } else if (status === TASK_STATUSES.toBeApproved) {
          this.handleFilter([{id: 599}], filterName);
        }
      }
    });
    this.subscription.add(routeSubscription);
  }

  getIconName(category, refObjectId, status) {
    return this.utilsService.getIconName(category, refObjectId, this.refObjects, status);
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  getPartnerName(id) {
    return this.utilsService.getPartnerName(id, this.partners);
  }

  getCategoryLabel(category) {
    return CATEGORIES_LABELS[category] || '';
  }

  getUsersNames(userIds) {
    return this.utilsService.getUsersNames(userIds, this.users);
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
    const infoUnits = this.utilsService.filterArrayByArray(infoUnitsSelected, infoUnitsFiltered);
    this.onSelectInfoUnits.emit(infoUnits);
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

  changePurpose(value, infoUnit) {
    infoUnit.purpose = value;
    this.emitInfoUnits();
  }

  clearPurpose(infoUnits) {
    if (infoUnits.some(item => item.purpose)) {
      infoUnits.forEach((item: any) => delete item.purpose);
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
