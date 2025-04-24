import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import {
  Account,
  CostCenter,
  InformationUnit,
  InfoUnitStatusNumber,
  InfoUnitStatusString,
  JournalEntryDTO,
  LoadInfoUnitsParams,
  Paging,
  PaymentInstance,
  PaymentInstanceStatusNumber,
  RefObject,
  State,
} from '@app/shared/models';
import { InfoUnitFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';
import {
  ConfirmDialogService,
  InfoUnitService,
  JournalEntryService,
  NotificationService,
  RefObjectService,
} from '@app/shared/services/local';
import { UploadService } from '@app/shared/services/local/upload.service';
import { EntityActions } from '@app/store/entities';
import {
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getCostCentersIsLoading,
} from '@app/store/entities/costCenters';
import * as actions from '@app/store/unified-process-view';
import { getIsLoadingComments } from '@app/store/unified-process-view';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { filter, map, take, takeWhile } from 'rxjs/operators';
import { SpeedFlowComponent } from '@app/shared/components/speed-flow/speed-flow.component';
import { MatDialog } from '@angular/material/dialog';
import { SPEED_FLOW } from '@app/shared/constants/store.constants';
import { TealUIModalService } from '@teal-ui';

interface CustomEvent {
  returnValue: string;
  preventDefault: () => void;
}

@UntilDestroy()
@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss'],
})
export class UnifiedProcessViewComponent implements OnInit, OnDestroy {
  isLoading$: Observable<boolean>;

  isInfoUnitUpdating$: Observable<boolean>;

  isBumped$: Observable<boolean>;

  isLoadingAccounts$: Observable<boolean>;

  informationUnits: InformationUnit[] = [];

  selectedInfoUnit: InformationUnit;

  showGrid = true;

  isPartnerNameExist = false;

  infoUnitWasChanged = false;

  refObjectTypeWasChanged = false;

  journalEntries: JournalEntryDTO[];

  scheduledJournalEntries: { journalEntries: JournalEntryDTO[]; executionDateTime: string }[];

  paymentsForApproveAndValidate: PaymentInstance[];

  regularPaymentInstance: PaymentInstance | PaymentInstance[];

  refObjects: RefObject[];

  accounts$: Observable<Account[]>;

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  isFiltered: boolean;

  public postApprovePaginate = false;

  private subscribedRefObjectId: number = null;

  private selectLastInfoUnit = false;

  public infoUnitLoadingState$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();

  protected readonly infoUnitStatusNumber = InfoUnitStatusNumber;

  infoUnitRequestsLoadings$ = [
    this.infoUnitFacadeService.getInfoUnitIsUpdating(),
    this.journalEntryService.isLoadingJournalEntries$,
    this.store.select(getCostCentersIsLoading),
    this.store.select(getIsLoadingComments),
  ];

  public speedFlowOpened: boolean;

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private journalEntryService: JournalEntryService,
    private refObjectService: RefObjectService,
    private route: ActivatedRoute,
    private router: Router,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private uploadService: UploadService,
    private translateService: TranslateService,
    private bookingAccountService: BookingAccountService,
    private dialog: MatDialog,
    private modalService: TealUIModalService,
  ) {}

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event: CustomEvent): CustomEvent {
    if (this.infoUnitWasChanged) {
      $event.preventDefault();
      // for legacy browsers that supports customized message

      $event.returnValue = this.translateService.instant('upv.unloadMessage');
    }
    return $event;
  }

  public ngOnInit(): void {
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.isInfoUnitUpdating$ = this.infoUnitFacadeService.getInfoUnitIsUpdating();
    this.isLoadingAccounts$ = this.refObjectService.isLoadingRefObjAccounts$;
    this.isBumped$ = this.infoUnitFacadeService.getInfoUnitIsBumped();
    this.refObjects = this.refObjectService.refObjects;

    this.getSelectedInformationUnit();
    this.listener();
    this.getInformationUnits();
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((queryParams) => {
      this.isFiltered = !!(
        queryParams.status ||
        queryParams.partnerId ||
        queryParams.category ||
        queryParams.refObjectId
      );
      this.loadInformationUnitByParams();

      if (
        !this.informationUnits?.some((item) => item.id === +queryParams.infoUnitId) ||
        +queryParams.infoUnitId === this.selectedInfoUnit?.id
      ) {
        this.loadInfoUnits();
      }
    });
  }

  public ngOnDestroy(): void {
    this.deselectInfoUnit();
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public loadInfoUnits(params: LoadInfoUnitsParams = {}) {
    const { page, size, sort, status, category, refObjectId, userId, partnerId } = params;

    const pageParam = page || this.route.snapshot.queryParams?.page || '0';
    const sizeParam = size || this.route.snapshot.queryParams?.size || '10';

    this.infoUnitFacadeService.loadInfoUnits({
      isHiddenOnUpv: true,
      minStatus: InfoUnitStatusString.UPLOADED,
      maxStatus: InfoUnitStatusString.SERVICE_VALIDATED,
      page: pageParam,
      size: sizeParam,
      sort: sort || this.route.snapshot.queryParams?.sort,
      status: status || this.route.snapshot.queryParams?.status?.split(','),
      category: category || this.route.snapshot.queryParams?.category,
      refObjectId: refObjectId || this.route.snapshot.queryParams?.refObjectId,
      userId: userId || this.route.snapshot.queryParams?.userId,
      partnerId: partnerId || this.route.snapshot.queryParams?.partnerId,
    });
  }

  public listener() {
    this.uploadService.closeUpload.pipe(untilDestroyed(this)).subscribe(() => {
      this.selectLastInfoUnit = true;
    });
  }

  private handleInitJournalEntries(selectedInfoUnit: InformationUnit): void {
    const { id } = selectedInfoUnit;
    this.paymentInstanceFacadeService
      .getRegularJournalEntriesByInfoUnitId(id)
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((journalEntries) => {
        this.journalEntries = journalEntries;
      });

    this.paymentInstanceFacadeService
      .getScheduledJournalEntriesByInfoUnitId(id)
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((journalEntries = []) => {
        if (journalEntries) {
          this.scheduledJournalEntries = journalEntries.filter(
            (val) =>
              val.journalEntries?.length &&
              PaymentInstanceStatusNumber[val.paymentInstanceStatus] <
                PaymentInstanceStatusNumber.PAYMENT_APPROVED,
          );
        }
      });

    this.paymentInstanceFacadeService
      .getPaymentsForApproveAndValidateByInfoUnitId(id)
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((journalEntries = []) => {
        if (journalEntries) {
          this.paymentsForApproveAndValidate = journalEntries.filter((val) => val.journalEntries?.length);
        }
      });

    this.paymentInstanceFacadeService
      .getPaymentInstanceByInfoUnitId(id, 'REGULAR')
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((paymentInstance) => {
        this.regularPaymentInstance = paymentInstance;
      });
  }

  public async handleInitAccounts(): Promise<void> {
    const { refObjectId } = this.selectedInfoUnit;
    if (refObjectId) {
      if (this.subscribedRefObjectId !== refObjectId && this.refObjects && this.refObjects.length) {
        this.subscribedRefObjectId = refObjectId;
        this.refObjectTypeWasChanged = false;

        this.accounts$ = this.bookingAccountService.getAccountsForUnit(refObjectId);
      }
    }
  }

  public confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService.open('views.dialogues.confirmUnsavedInfoUnitChange').pipe(
        map((value) => {
          return Boolean(value);
        }),
      );
    }
    return true;
  }

  public selectInfoUnit(informationUnit: InformationUnit): void {
    if (informationUnit?.id === this.selectedInfoUnit?.id) {
      return;
    }

    if (this.infoUnitWasChanged) {
      this.confirmDialogService
        .open('views.dialogues.confirmUnsavedInfoUnitChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            this.selectSingleInfoUnit(informationUnit);
          }
        });
    } else {
      this.selectSingleInfoUnit(informationUnit);
    }
  }

  private selectSingleInfoUnit(informationUnit: InformationUnit): void {
    if (informationUnit && this.selectedInfoUnit?.id !== informationUnit.id) {
      setTimeout(() => {
        this.selectedInfoUnit = informationUnit;
      });

      this.addRouteParamsToUrl(informationUnit.id, informationUnit.status);
    }
  }

  public selectMultipleInfoUnits(informationUnit: InformationUnit): void {
    const { id } = informationUnit;
    this.store.dispatch(actions.selectMultipleInformationUnits({ id }));
  }

  public handleInfoUnitWasShared(): void {
    if (!this.showGrid) {
      this.togglePreviewMode();
    }
    const availableInfoUnits = this.informationUnits.filter((iu) => this.selectedInfoUnit?.id !== iu.id);
    this.infoUnitService.save(
      {
        id: this.selectedInfoUnit?.id,
        hiddenOnUpv: true,
      },
      true,
      true,
    );
    if (availableInfoUnits.length) {
      this.selectSingleInfoUnit(availableInfoUnits[0]);
      this.infoUnitFacadeService.updateSelectedInfoUnit(availableInfoUnits[0]);
    } else {
      this.infoUnitWasChanged = false;
      this.deselectInfoUnit();
      this.infoUnitFacadeService.deleteInfoUnit();
      this.handlePageChangeOnLastImportantDocumentSave();
    }
  }

  private handlePageChangeOnLastImportantDocumentSave(): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { page, infoUnitId, step, ...params } = this.route.snapshot.queryParams; // we need to exclude infoUnitId and step info from url

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        ...params,
        page: Math.max(0, parseInt(page, 10) - 1),
      },
    });
  }

  public togglePreviewMode(): void {
    this.showGrid = !this.showGrid;
  }

  public selectNextInfoUnit(): void {
    const index = this.informationUnits.indexOf(
      this.informationUnits.filter((item) => item.id === this.selectedInfoUnit.id)[0],
    );
    if (index + 1 === this.informationUnits.length) {
      this.infoUnitFacadeService
        .loadApiInfoUnits(
          InfoUnitStatusString.UPLOADED,
          InfoUnitStatusString.SERVICE_VALIDATED,
          +this.route.snapshot.queryParams.page + 1,
          this.route.snapshot.queryParams.size,
          true,
        )
        .subscribe((data) => {
          const nextPageInfoUnit = data.informationUnits[0];
          this.infoUnitFacadeService.updateSelectedInfoUnit(nextPageInfoUnit);
          this.infoUnitFacadeService.updateAllInfoUnits(data);
          this.addRouteParamsToUrl(
            nextPageInfoUnit.id,
            nextPageInfoUnit.status,
            +this.route.snapshot.queryParams.page + 1,
          );
        });
    } else {
      this.infoUnitFacadeService.updateSelectedInfoUnit(this.informationUnits[index + 1]);
      this.addRouteParamsToUrl(this.informationUnits[index + 1].id, this.informationUnits[index + 1].status);
    }
  }

  public selectPrevInfoUnit(): void {
    const index = this.informationUnits.indexOf(
      this.informationUnits.filter((item) => item.id === this.selectedInfoUnit.id)[0],
    );
    if (index === 0) {
      this.infoUnitFacadeService
        .loadApiInfoUnits(
          InfoUnitStatusString.UPLOADED,
          InfoUnitStatusString.SERVICE_VALIDATED,
          +this.route.snapshot.queryParams.page - 1,
          this.route.snapshot.queryParams.size,
          true,
        )
        .subscribe((data) => {
          const nextPageInfoUnit = data.informationUnits[data.informationUnits.length - 1];
          this.infoUnitFacadeService.updateSelectedInfoUnit(nextPageInfoUnit);
          this.infoUnitFacadeService.updateAllInfoUnits(data);
          this.addRouteParamsToUrl(
            nextPageInfoUnit.id,
            nextPageInfoUnit.status,
            +this.route.snapshot.queryParams.page - 1,
          );
        });
    } else {
      this.infoUnitFacadeService.updateSelectedInfoUnit(this.informationUnits[index - 1]);
      this.addRouteParamsToUrl(this.informationUnits[index - 1].id, this.informationUnits[index - 1].status);
    }
  }

  public deleteInfoUnits(infoUnits: InformationUnit[]): void {
    if (this.infoUnitStatusNumber[this.selectedInfoUnit.status] > this.infoUnitStatusNumber.ASCERTAINED_OCR) {
      const modal = this.modalService.open(undefined, {
        title: this.translateService.instant('views.notifications.deletionNotPossible'),
        description: this.translateService.instant('views.notifications.documentCantDelete'),
        submitLabel: this.translateService.instant('actions.dismiss'),
        size: 'md',
        hideCloseButton: true,
        disableClose: false,
      });
      modal.then((result) => {
        return true;
        console.log('Modal result:', result);
      });
      console.warn(modal);
    } else {
      const isLast = this.informationUnits.length === 1;
      this.confirmDialogService
        .afterConfirm(
          'views.dialogues.deleteInfoUnits',
          () => this.infoUnitService.deleteInfoUnits(infoUnits, isLast),
          'dialog-danger',
        )
        .pipe(untilDestroyed(this))
        .subscribe(() => {
          // Set selectedInfoUnit to null if no infoUnits and set to first one infoUnit otherwise
          this.store.dispatch(
            actions.selectInformationUnit({
              id: this.informationUnits.length ? this.informationUnits[0].id : null,
            }),
          );
          return this.notificationService.open('views.notifications.infoUnitDeleteSuccess');
        });
    }
  }

  public handleInfoUnitChangedState(isChanged: boolean): void {
    this.infoUnitWasChanged = isChanged;
  }

  public onSelectRefObject(refObjectId: number): void {
    if (this.subscribedRefObjectId !== refObjectId && this.refObjects && this.refObjects.length) {
      const selectedRefObjectNodeType =
        this.selectedInfoUnit && this.refObjectService.getRefObjectType(this.selectedInfoUnit.refObjectId);
      const newRefObjectNodeType =
        this.selectedInfoUnit && this.refObjectService.getRefObjectType(refObjectId);
      const isRefObjectTypeChanged = newRefObjectNodeType !== selectedRefObjectNodeType;
      this.refObjectTypeWasChanged = selectedRefObjectNodeType !== null && isRefObjectTypeChanged;
    }
    this.getCostCenters(refObjectId, false);
  }

  public getCostCenters(refObjectId: number, isLoading?: boolean): void {
    if (refObjectId) {
      this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId, isLoading }));
      this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId(refObjectId));
      this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId(refObjectId));
    } else {
      this.costCenters1$ = of([]);
      this.costCenters2$ = of([]);
    }
  }

  private handleInfoUnitSelection(selectedInfoUnit = this.selectedInfoUnit) {
    if (selectedInfoUnit) {
      this.handleInitAccounts();
      this.getComments(selectedInfoUnit);
      this.getCostCenters(selectedInfoUnit.refObjectId);
      this.handleInitJournalEntries(selectedInfoUnit);
    }
  }

  public getComments(selectedInfoUnit: InformationUnit): void {
    this.store.dispatch(actions.infoUnitCommentsLoad({ infoUnitId: selectedInfoUnit.id }));
  }

  private deselectInfoUnit(): void {
    this.store.dispatch(actions.selectInformationUnit({ id: null }));
  }

  private addRouteParamsToUrl(infoUnitId, infoUnitStatus, page = this.route.snapshot.queryParams.page) {
    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: {
        page,
        size: this.route.snapshot.queryParams.size,
        infoUnitId,
        step: this.detectStepFromStatus(infoUnitStatus),
      },
      queryParamsHandling: 'merge',
    });
  }

  private detectStepFromStatus(status: InfoUnitStatusString) {
    let stepForUrl;
    if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER
    ) {
      stepForUrl = 1;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED
    ) {
      stepForUrl = 2;
    } else if (
      InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES
    ) {
      stepForUrl = 2;
    } else if (InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.ASCERTAINED_PAYMENT_INSTANCES) {
      stepForUrl = 3;
    } else {
      stepForUrl = 0;
    }
    return stepForUrl + 1;
  }

  private getInformationUnits(): void {
    this.getInformationUnits$()
      .pipe(untilDestroyed(this))
      .subscribe((informationUnits: InformationUnit[]) => {
        if (this.selectLastInfoUnit) {
          this.selectSingleInfoUnit(informationUnits[informationUnits.length - 1]);
          this.selectLastInfoUnit = false;
        }
        this.informationUnits = informationUnits.filter((item) => item.hiddenOnUpv === false);
        const params = this.route.snapshot.queryParams;
        const infoUnitId = params ? +params.infoUnitId : null;
        const isInfoUnitIdInResult = this.informationUnits.some((infoUnit) => infoUnit.id === infoUnitId);

        if ((this.informationUnits.length === 0 && !this.isFiltered) || !isInfoUnitIdInResult) {
          this.deselectInfoUnit();
          this.infoUnitFacadeService.deleteInfoUnit();
          if (this.informationUnits.length) {
            this.addRouteParamsToUrl(null, null);
          }
        }
      });
  }

  private getSelectedInformationUnit(): void {
    this.infoUnitFacadeService
      .getSelectedInfoUnit()
      .pipe(untilDestroyed(this))
      .subscribe((selectedInfoUnit) => {
        this.selectedInfoUnit = selectedInfoUnit;
        if (this.selectedInfoUnit && sessionStorage.getItem(SPEED_FLOW) && !this.speedFlowOpened) {
          this.openSpeedFlowDialog();
        }
        if (!this.selectedInfoUnit) {
          this.handleInfoUnitChangedState(false);
        }

        if (!this.selectedInfoUnit && !this.showGrid) {
          this.showGrid = true;
        }
        if (this.selectedInfoUnit?.id) {
          this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(this.selectedInfoUnit?.id);
        }

        if (!this.route.snapshot.queryParamMap.get('step')) {
          this.addStepParamToRoute(selectedInfoUnit);
        }

        this.handleInfoUnitSelection();
      });
  }

  openSpeedFlowDialog(): void {
    this.speedFlowOpened = true;
    const dialogRef = this.dialog.open(SpeedFlowComponent, {
      width: '70vw',
      maxWidth: '70vw',
      height: '90vh',
      disableClose: true,
      data: {
        selectedUnit: this.selectedInfoUnit,
      },
    });
    dialogRef.afterClosed().subscribe(() => {
      this.speedFlowOpened = false;
      this.infoUnitFacadeService.loadSelectedInfoUnit(this.selectedInfoUnit.id);
      sessionStorage.removeItem(SPEED_FLOW);
    });
  }

  private addStepParamToRoute(infoUnit: InformationUnit): void {
    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: {
        step: this.detectStepFromStatus(infoUnit.status),
      },
      queryParamsHandling: 'merge',
    });
  }

  private getInformationUnits$(): Observable<InformationUnit[]> {
    return this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(
        map((infoUnits: InformationUnit[]) =>
          infoUnits.sort((a: InformationUnit, b: InformationUnit) => Number(a.paused) - Number(b.paused)),
        ),
      );
  }

  private loadInformationUnitByParams(): void {
    this.getInformationUnits$()
      .pipe(
        untilDestroyed(this),
        filter((infoUnits) => !!infoUnits.length || this.isFiltered),
        take(1),
      )
      .subscribe((infoUnits) => {
        const params = this.route.snapshot.queryParams;
        const infoUnitId = params ? +params.infoUnitId : null;
        if (infoUnitId) {
          const findInfoUnit = infoUnits.find((infoUnit) => infoUnit.id === infoUnitId);
          if (!findInfoUnit) {
            this.infoUnitFacadeService.loadSelectedInfoUnit(infoUnitId);
          } else {
            this.infoUnitFacadeService.updateSelectedInfoUnit(findInfoUnit);
          }
        }
      });
  }

  public handlePostApprovePaginate(isPostApprove: boolean): void {
    this.postApprovePaginate = isPostApprove;
  }

  public onPaginate({
    page,
    size,
    sortProperty,
    sortDirection,
  }: {
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }) {
    const params = { ...this.route.snapshot.queryParams };
    params.page = page;
    params.size = size;
    if (sortDirection) {
      params.sort = `${sortProperty},${sortDirection}`;
    } else {
      params.sort = '';
    }

    if (this.postApprovePaginate && page > 0) {
      this.infoUnitFacadeService
        .getInfoUnitsPagination()
        .pipe(take(1))
        .subscribe((pagination: Paging) => {
          if (pagination.numberOfElements === 0) {
            const newParams = { ...params };
            newParams.infoUnitId = null;
            newParams.page = page - 1;
            newParams.size = size;
            this.router.navigate([routesList.unifiedProcessView], {
              queryParams: newParams,
              queryParamsHandling: 'merge',
            });
          }
        });
    } else {
      this.router.navigate([routesList.unifiedProcessView], {
        queryParams: params,
        queryParamsHandling: 'merge',
      });
    }
    this.handlePostApprovePaginate(false);
  }

  public onFilter(filters) {
    const params = { ...this.route.snapshot.queryParams };
    params.page = 0;
    if (filters.status) {
      params.status = filters.status.join(',');
    }
    if (filters.category) {
      params.category = filters.category.join(',');
    }
    if (filters.refObjectId) {
      params.refObjectId = filters.refObjectId.join(',');
    }
    if (filters.userId) {
      params.userId = filters.userId.join(',');
    }
    if (filters.partnerId) {
      params.partnerId = filters.partnerId.join(',');
    }

    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }
}
