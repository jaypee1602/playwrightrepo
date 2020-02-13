import {Component, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import {FilterSelectNames, Partner, RefObject} from '@app/core/models';
import {Subject, Subscription} from 'rxjs';
import {MatSort, MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPartnersAll} from '@app/core/entities';
import {PartnersActions} from '@app/core/entities/partners';
import {FormControl, FormGroup} from '@angular/forms';

enum filterNames {
  partnerId = 'partnerId',
  category = 'category',
  refObjectId = 'refObjectId',
  fromDate = 'fromDate',
  toDate = 'toDate'
}

@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss']
})
export class DocumentsGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['status', 'created', 'partnerId', 'category', 'refObjectId'];
  selection = new SelectionModel<any>(true, []);
  partners: Partner[];
  filterSelectNames = FilterSelectNames;
  openChanges: Subject<any> = new Subject();
  filterNames = filterNames;

  filterValues = {
    [filterNames.category]: [],
    [filterNames.partnerId]: [],
    [filterNames.refObjectId]: [],
    [filterNames.fromDate]: null,
    [filterNames.toDate]: null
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

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>
  ) {
    const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => {
      this.partners = partners;
    });
    this.subscription.add(partnersSubscription);
  }

  ngOnInit() {
    if (!this.partners.length) {
      this.store.dispatch(PartnersActions.PartnersLoad());
    }
    this.dateForm.get([filterNames.fromDate]).valueChanges.subscribe(fromDateValue => {
      this.filterValues.fromDate = new Date(fromDateValue);
      this.dataSource.filter = this.filterValues;
    });
    this.dateForm.get([filterNames.toDate]).valueChanges.subscribe(toDateValue => {
      this.filterValues.toDate = new Date(toDateValue);
      this.dataSource.filter = this.filterValues;
    });
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (infoUnit, filter) => {
      return (!!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.indexOf(infoUnit.refObjectId) > -1))
        && (!!filter.category && (!filter.category.length || filter.category.indexOf(infoUnit.category) > -1))
        && (!!filter.partnerId && (!filter.partnerId.length || filter.partnerId.indexOf(infoUnit.partnerId) > -1))
        && (!filter.fromDate || (new Date(infoUnit.created) >= filter.fromDate))
        && (!filter.toDate || (new Date(infoUnit.created) <= filter.toDate));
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

  getPartnerName(id) {
    return this.utilsService.getPartnerName(id, this.partners);
  }

  stringToDateFormatter(date: string): string {
    return this.utilsService.stringToDateFormatter(date);
  }

  handleFilter(filterValue, filterName) {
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

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
