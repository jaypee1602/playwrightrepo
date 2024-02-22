import { SelectionModel } from '@angular/cdk/collections';
import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { FilterNames, FilterSelectNames, routesList } from '@app/shared/constants';
import {
  Category,
  FilterItemType,
  FilterType,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  InformationUnit,
  Paging,
  PartnerType,
} from '@app/shared/models';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { UtilsService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject, merge, tap } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss'],
})
export class DocumentsGridComponent implements OnInit, AfterViewInit {
  dataSource;

  displayedColumns = [
    'status',
    'created',
    'fileData.originalFileName',
    'partnerId',
    'category',
    'refObjectId',
    'financialAssetId',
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
    [FilterNames.financialAssetId]: [],
  };

  dateForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  public pageSizeOptions: number[] = [10, 20];

  public currentPageNumber: number;

  public pageSize = 10;

  public totalElements: number;

  @Input() set informationUnits(informationUnits: InformationUnit[]) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Input() financialAssets = [];

  @Output() displaySummary = new EventEmitter();

  @Output() paginate = new EventEmitter<{
    pageSize: number;
    currentPageNumber: number;
  }>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly utilsService: UtilsService,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {
    this.initInitialPaginationData();
    this.watchPaginationChange();
  }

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

  ngAfterViewInit() {
    merge(this.paginator.page)
      .pipe(
        untilDestroyed(this),
        tap(() => {
          this.paginate.emit({
            currentPageNumber: this.paginator.pageIndex,
            pageSize: this.paginator.pageSize,
          });
        }),
      )
      .subscribe();
  }

  private initInitialPaginationData(): void {
    this.currentPageNumber = this.route.snapshot.queryParams.page;
    this.pageSize = this.route.snapshot.queryParams.size;
  }

  private watchPaginationChange(): void {
    this.infoUnitFacadeService
      .getInfoUnitsPagination()
      .pipe(untilDestroyed(this))
      .subscribe((pagination: Paging) => {
        this.totalElements = pagination?.totalElements;
        this.currentPageNumber = pagination?.currentPageNumber;
        this.pageSize = pagination?.pageSize;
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
      (!filter.statusId.length || this.utilsService.filterByStatus(infoUnit, filter.statusId)) &&
      !!filter.financialAssetId &&
      (!filter.financialAssetId.length || filter.financialAssetId.includes(infoUnit.financialAssetId));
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
