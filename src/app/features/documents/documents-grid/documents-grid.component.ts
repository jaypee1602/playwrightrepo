import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import {FilterSelectNames, Partner, RefObject, PartnerType, FilterNames, InformationUnit} from '@app/core/models';
import {Subject, Subscription} from 'rxjs';
import {MatSort, MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getCreditorsAll, getDebtorsAll} from '@app/core/entities';
import {FormControl, FormGroup} from '@angular/forms';
import {CATEGORIES_LABELS} from '@app/constants';

@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss']
})
export class DocumentsGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['status', 'previewColumn', 'created', 'partnerId', 'category', 'refObjectId'];
  selection = new SelectionModel<any>(true, []);
  partners: Partner[];
  creditors: Partner[] = [];
  debtors: Partner[] = [];
  filterSelectNames = FilterSelectNames;
  partnerType = PartnerType;
  openChanges: Subject<any> = new Subject();
  filterNames = FilterNames;

  filterValues = {
    [FilterNames.category]: [],
    [FilterNames.partnerId]: [],
    [FilterNames.refObjectId]: [],
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null
  };

  dateForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  private subscription: Subscription = new Subscription();

  @Input() refObjects: RefObject[];

  @Input() set informationUnits(informationUnits) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Input() set filter(filterValues) {
    if (filterValues) {
      this.dataSource.filter = filterValues;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Output() onSelectInfoUnit = new EventEmitter();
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
    this.subscription.add(creditorsSubscription).add(debtorsSubscription);
  }

  ngOnInit() {
    this.dateForm.get([FilterNames.fromDate]).valueChanges.subscribe(fromDateValue => {
      this.filterValues.fromDate = new Date(fromDateValue);
      this.dataSource.filter = this.filterValues;
    });
    this.dateForm.get([FilterNames.toDate]).valueChanges.subscribe(toDateValue => {
      this.filterValues.toDate = new Date(toDateValue);
      this.dataSource.filter = this.filterValues;
    });
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (infoUnit, filter) => {
      return (!!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.includes(infoUnit.refObjectId)))
        && (!!filter.category && (!filter.category.length || filter.category.includes(infoUnit.category)))
        && (!filter.fromDate || (new Date(infoUnit.created) >= filter.fromDate))
        && (!filter.toDate || (new Date(infoUnit.created) <= filter.toDate))
        && (!!filter.partnerId && (!filter.partnerId.length || filter.partnerId.includes(infoUnit.creditorId) ||
          filter.partnerId.includes(infoUnit.debtorId)));
    };
    this.dataSource.sort = this.sort;
    this.dataSource.filter = this.filterValues;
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

  handleFilter(filterValue, filterName) {
    if (filterName === FilterNames.category) {
      filterValue.forEach(item => item.id = item.name);
    }
    this.filterValues[filterName] = filterValue.map(item => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && filterValue.length) {
      const isLength = Object.values(this.filterValues).some(item => !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  openSelect(name) {
    this.openChanges.next(name);
  }

  clearDateFilter() {
    this.dateForm.reset();
    this.filterValues.fromDate = null;
    this.filterValues.toDate = null;
    this.dataSource.filter = this.filterValues;
  }

  selectInfoUnit(infoUnit: InformationUnit) {
    this.onSelectInfoUnit.emit(infoUnit);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
