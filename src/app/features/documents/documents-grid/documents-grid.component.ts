import { SelectionModel } from '@angular/cdk/collections';
import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { FilterNames, FilterSelectNames, PaymentStatus, routesList } from '@app/shared/constants';
import {
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  InformationUnit,
  LoadInfoUnitsParams,
  Paging,
  PartnerType,
} from '@app/shared/models';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject, merge, tap } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-documents-grid',
  templateUrl: './documents-grid.component.html',
  styleUrls: ['./documents-grid.component.scss'],
})
export class DocumentsGridComponent implements AfterViewInit {
  dataSource;

  displayedColumns = [
    'status',
    'created',
    'fileData.originalFileName',
    'partnerId',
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
    [FilterNames.status]: [],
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

  sortProperty;

  sortDirection;

  public readonly paymentStatusTypes = PaymentStatus;

  @Input() set informationUnits(informationUnits: InformationUnit[]) {
    if (informationUnits) {
      this.initTable(informationUnits);
    }
  }

  @Input() financialAssets = [];

  @Input() infoUnitsFilterValues: LoadInfoUnitsParams = {};

  @Output() displaySummary = new EventEmitter();

  @Output() paginate = new EventEmitter<{
    pageSize: number;
    currentPageNumber: number;
    sortProperty: string;
    sortDirection: string;
  }>();

  @Output() financialAssetSelect = new EventEmitter<number[]>();

  @Output() filterChange = new EventEmitter<LoadInfoUnitsParams>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(
    private route: ActivatedRoute,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {
    this.initInitialPaginationData();
    this.watchPaginationChange();

    this.sortProperty = route.snapshot.queryParams.sort ? route.snapshot.queryParams.sort.split(',')[0] : '';
    this.sortDirection = route.snapshot.queryParams.sort ? route.snapshot.queryParams.sort.split(',')[1] : '';
  }

  ngAfterViewInit() {
    merge(this.sort.sortChange, this.paginator.page)
      .pipe(
        untilDestroyed(this),
        tap(() => {
          this.paginate.emit({
            currentPageNumber: this.paginator.pageIndex,
            pageSize: this.paginator.pageSize,
            sortProperty: this.sort.active,
            sortDirection: this.sort.direction,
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
  }

  openSelect(name: string): void {
    this.openChanges.next(name);
  }

  clearDateFilter(): void {
    this.dateForm.reset();
  }

  onDisplaySummary(infoUnit: InformationUnit): void {
    this.displaySummary.emit(infoUnit);
  }

  onFilterChange(value, key: FilterNames): void {
    this.filterChange.emit({ [key]: value });
  }

  public returnIdsArrayFromObjectArrays(arr: { id?: string | number }[]) {
    return arr?.map((item) => item.id);
  }
}
