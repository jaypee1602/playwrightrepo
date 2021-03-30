import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { PartnerType, InformationUnit, InfoUnitStatus } from '@app/core/models';
import { Subject } from 'rxjs';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/core/services';
import { FormControl, FormGroup } from '@angular/forms';
import { FilterSelectNames, FilterNames, routesList } from '@app/constants';

@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss'],
})
export class DocumentsGridComponent implements OnInit {
  dataSource: any;

  displayedColumns = [
    'status',
    'previewColumn',
    'created',
    'partnerId',
    'category',
    'refObjectId',
    'userIds',
    'infoColumn',
    'editColumn',
  ];

  selection = new SelectionModel<any>(true, []);

  filterSelectNames = FilterSelectNames;

  partnerType = PartnerType;

  openChanges: Subject<any> = new Subject();

  filterNames = FilterNames;

  status = InfoUnitStatus;

  routesList = routesList;

  filterValues = {
    [FilterNames.category]: [],
    [FilterNames.partnerId]: [],
    [FilterNames.refObjectId]: [],
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
    [FilterNames.userId]: [],
    [FilterNames.statusId]: [],
  };

  dateForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  @Input() set informationUnits(informationUnits) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Input() set filter(filterValues) {
    if (filterValues) {
      this.dataSource.filter = filterValues;
    } else if (this.dataSource) {
      this.dataSource.filter = '';
    }
  }

  @Output() onPreviewDocument = new EventEmitter();

  @Output() onDisplaySummary = new EventEmitter();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private readonly utilsService: UtilsService) {}

  ngOnInit() {
    this.dateForm
      .get([FilterNames.fromDate])
      .valueChanges.subscribe((fromDateValue) => {
        this.filterValues.fromDate = new Date(fromDateValue);
        this.dataSource.filter = this.filterValues;
      });
    this.dateForm
      .get([FilterNames.toDate])
      .valueChanges.subscribe((toDateValue) => {
        this.filterValues.toDate = new Date(toDateValue);
        this.dataSource.filter = this.filterValues;
      });
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (infoUnit, filter) =>
      !!filter.refObjectId &&
      (!filter.refObjectId.length ||
        filter.refObjectId.includes(infoUnit.refObjectId)) &&
      !!filter.category &&
      (!filter.category.length ||
        filter.category.includes(infoUnit.category)) &&
      (!filter.fromDate || new Date(infoUnit.created) >= filter.fromDate) &&
      (!filter.toDate || new Date(infoUnit.created) <= filter.toDate) &&
      !!filter.partnerId &&
      (!filter.partnerId.length ||
        filter.partnerId.includes(infoUnit.partnerId)) &&
      !!filter.userId &&
      (!filter.userId.length ||
        infoUnit.processingUserIds.some((id) => filter.userId.includes(id))) &&
      !!filter.statusId &&
      (!filter.statusId.length ||
        this.utilsService.filterByStatus(infoUnit, filter.statusId));
    this.dataSource.sort = this.sort;
    this.dataSource.filter = this.filterValues;
  }

  handleFilter(filters, filterName) {
    let filterValue = [...filters];
    if (filterName === FilterNames.category) {
      filterValue = filterValue.map((item) => ({ ...item, id: item.name }));
    }
    this.filterValues[filterName] = filterValue.map((item) => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some(
        (item) => item && !!item.length,
      );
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

  previewDocument(infoUnit: InformationUnit) {
    this.onPreviewDocument.emit(infoUnit);
  }

  displaySummary(infoUnit) {
    this.onDisplaySummary.emit(infoUnit);
  }
}
