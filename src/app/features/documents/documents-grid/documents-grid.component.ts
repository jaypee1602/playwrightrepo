import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import {
  Category,
  FilterItemType,
  FilterType,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  InformationUnit,
  PartnerType,
} from '@app/shared/models';
import { Subject } from 'rxjs';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/shared/services/local';
import { FormControl, FormGroup } from '@angular/forms';
import { FilterSelectNames, FilterNames, routesList } from '@app/shared/constants';
import { InfoUnitFacadeService } from '@app/shared/services/facade';

@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss'],
})
export class DocumentsGridComponent implements OnInit {
  dataSource;

  displayedColumns = [
    'status',
    'created',
    'fileData.originalFileName',
    'partnerId',
    'category',
    'refObjectId',
    'infoColumn',
    'editColumn',
  ];

  selection = new SelectionModel<InformationUnit>(true, []);

  filterSelectNames = FilterSelectNames;

  partnerType = PartnerType;

  openChanges: Subject<string> = new Subject();

  filterNames = FilterNames;

  infoUnitStatusNumber = InfoUnitStatusNumber;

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

  @Input() set informationUnits(informationUnits: InformationUnit[]) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Output() displaySummary = new EventEmitter();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private readonly utilsService: UtilsService,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {}

  ngOnInit(): void {
    this.dateForm.get([FilterNames.fromDate]).valueChanges.subscribe((fromDateValue) => {
      this.filterValues.fromDate = new Date(fromDateValue);
      this.dataSource.filter = this.filterValues;
    });
    this.dateForm.get([FilterNames.toDate]).valueChanges.subscribe((toDateValue) => {
      this.filterValues.toDate = new Date(toDateValue);
      this.dataSource.filter = this.filterValues;
    });
  }

  public onInfoUnitEditClick(infoUnitId: number): void {
    this.infoUnitFacadeService.navigateToUPVPageWithIntoUnitId(
      InfoUnitStatusString.UPLOADED,
      InfoUnitStatusString.SERVICE_VALIDATED,
      infoUnitId,
    );
  }

  initTable(infoUnits: InformationUnit[]): void {
    this.dataSource = new MatTableDataSource(infoUnits);
    this.dataSource.filterPredicate = (infoUnit, filter) =>
      !!filter.refObjectId &&
      (!filter.refObjectId.length || filter.refObjectId.includes(infoUnit.refObjectId)) &&
      !!filter.category &&
      (!filter.category.length || filter.category.includes(infoUnit.category)) &&
      (!filter.fromDate || new Date(infoUnit.created) >= filter.fromDate) &&
      (!filter.toDate || new Date(infoUnit.created) <= filter.toDate) &&
      !!filter.partnerId &&
      (!filter.partnerId.length || filter.partnerId.includes(infoUnit.partnerId)) &&
      !!filter.userId &&
      (!filter.userId.length || infoUnit.processingUserIds.some((id) => filter.userId.includes(id))) &&
      !!filter.statusId &&
      (!filter.statusId.length || this.utilsService.filterByStatus(infoUnit, filter.statusId));
    this.dataSource.sort = this.sort;
    this.dataSource.filter = this.filterValues;
  }

  handleFilter(filters: FilterType, filterName: string): void {
    let filterValue = [...filters];
    if (filterName === FilterNames.category) {
      filterValue = filterValue.map((item: Category) => ({ ...item, id: item.name }));
    }
    this.filterValues[filterName] = filterValue.map((item: FilterItemType) => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some((item) => item && !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  openSelect(name: string): void {
    this.openChanges.next(name);
  }

  clearDateFilter(): void {
    this.dateForm.reset();
    this.filterValues.fromDate = null;
    this.filterValues.toDate = null;
    this.dataSource.filter = this.filterValues;
  }

  onDisplaySummary(infoUnit: InformationUnit): void {
    this.displaySummary.emit(infoUnit);
  }
}
