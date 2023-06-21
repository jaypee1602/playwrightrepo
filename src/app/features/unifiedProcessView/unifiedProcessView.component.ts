import { Component, OnDestroy, HostListener, OnInit } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { filter, map, take, takeWhile } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {
  AccountService,
  InfoUnitService,
  NotificationService,
  RefObjectService,
  JournalEntryService,
} from '@app/core/services';
import {
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  EntityActions,
  getCostCentersIsLoading,
} from '@app/core/entities';
import { canUpload } from '@app/core/store/my-user';
import {
  InformationUnit,
  JournalEntry,
  RefObject,
  CostCenter,
  Account,
  InfoUnitStatusString,
  PaymentInstance,
  InfoUnitStatusNumber,
} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { routesList } from '@app/constants';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { UploadService } from '@app/core/services/upload.service';
import { getIsLoadingComments } from './unifiedProcessView.selectors';
import * as actions from './unifiedProcessView.actions';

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

  canUpload$: Observable<boolean>;

  isLoadingAccounts$: Observable<boolean>;

  informationUnits: InformationUnit[] = [];

  selectedInfoUnit: InformationUnit;

  showGrid = true;

  isPartnerNameExist = false;

  infoUnitWasChanged = false;

  refObjectTypeWasChanged = false;

  journalEntries: JournalEntry[];

  scheduledJournalEntries: { journalEntries: any; executionDateTime: any }[];

  paymentsForApproveAndValidate: PaymentInstance[];

  regularPaymentInstance: PaymentInstance | PaymentInstance[];

  refObjects: RefObject[];

  accounts: Account[];

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  private subscribedRefObjectId: number = null;

  private selectLastInfoUnit = false;

  infoUnitRequestsLoadings$ = [
    this.infoUnitFacadeService.getInfoUnitIsUpdating(),
    this.journalEntryService.isLoadingJournalEntries$,
    this.store.select(getCostCentersIsLoading),
    this.store.select(getIsLoadingComments),
  ];

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private journalEntryService: JournalEntryService,
    private refObjectService: RefObjectService,
    private accountService: AccountService,
    private route: ActivatedRoute,
    private router: Router,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private uploadService: UploadService,
  ) {}

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event: CustomEvent): CustomEvent {
    if (this.infoUnitWasChanged) {
      $event.preventDefault();
      // for legacy browsers that supports customized message
      // eslint-disable-next-line no-param-reassign
      $event.returnValue =
        'You have unsaved changes in active infoUnit. Do you really want to close the window?';
    }
    return $event;
  }

  public ngOnInit(): void {
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.isInfoUnitUpdating$ = this.infoUnitFacadeService.getInfoUnitIsUpdating();
    this.isLoadingAccounts$ = this.refObjectService.isLoadingRefObjAccounts$;
    this.canUpload$ = this.store.select(canUpload);
    this.isBumped$ = this.infoUnitFacadeService.getInfoUnitIsBumped();
    this.refObjects = this.refObjectService.refObjects;

    this.loadInfoUnits();
    this.getInformationUnits();
    this.loadInformationUnitByParams();
    this.getSelectedInformationUnit();
    this.listener();
    this.route.queryParams.subscribe(queryParams => {
      // do something with the query params
      // console.warn('queryParams', queryParams);
      console.warn(+queryParams.infoUnitId, this.selectedInfoUnit.id);
      if(+queryParams.infoUnitId === this.selectedInfoUnit.id) {
        this.loadInfoUnits();
      } else {
        this.infoUnitFacadeService.loadSelectedInfoUnit(queryParams.infoUnitId);
        console.warn('dont load');
      }
    });
  }

  public ngOnDestroy(): void {
    this.deselectInfoUnit();
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public loadInfoUnits(
    page = this.route.snapshot.queryParams?.page,
    size = this.route.snapshot.queryParams?.size,
    sort = this.route.snapshot.queryParams?.sort,
    statusId = this.route.snapshot.queryParams?.statusId,
    category = this.route.snapshot.queryParams?.category,
    refObjectId = this.route.snapshot.queryParams?.refObjectId,
    userId = this.route.snapshot.queryParams?.userId,
    partnerId = this.route.snapshot.queryParams?.partnerId,
  ) {
    this.infoUnitFacadeService.loadInfoUnits(
      InfoUnitStatusString.UPLOADED,
      InfoUnitStatusString.SERVICE_VALIDATED,
      page || '0',
      size || '10',
      sort,
      statusId,
      category,
      refObjectId,
      userId,
      partnerId,
    );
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
      .getSheduledJournalEntriesByInfoUnitId(id)
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((journalEntries = []) => {
        if (journalEntries) {
          this.scheduledJournalEntries = journalEntries.filter((val) => val.journalEntries?.length);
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

        this.accountService
          .getBookingAccounts(refObjectId)
          .pipe(
            untilDestroyed(this),
            takeWhile(() => this.subscribedRefObjectId === refObjectId),
            filter((item) => !!item),
          )
          .subscribe((accounts) => {
            this.accounts = [...accounts];
          });
      }
    }
  }

  public confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService.open('views.dialogues.confirmUnsavedInfoUnitChange');
    }
    return true;
  }

  public selectInfoUnit(informationUnit: InformationUnit): void {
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
      // this.infoUnitFacadeService.loadSelectedInfoUnit(informationUnit.id);
      setTimeout(() => {
        this.selectedInfoUnit = informationUnit;
      })
      this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(informationUnit.id);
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
    if (availableInfoUnits.length) {
      this.selectSingleInfoUnit(availableInfoUnits[0]);
    } else {
      this.deselectInfoUnit();
    }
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
    this.confirmDialogService
      // TODO: refactor to use the fully qualified set of NgRx actions and notification at app.effects
      .afterConfirm(
        'views.dialogues.deleteInfoUnits',
        () => this.infoUnitService.deleteInfoUnits(infoUnits),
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
      this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId, refObjectId);
      this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId, refObjectId);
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
        this.informationUnits = informationUnits;
      });
  }

  private getSelectedInformationUnit(): void {
    this.infoUnitFacadeService
      .getSelectedInfoUnit()
      .pipe(untilDestroyed(this))
      .subscribe((selectedInfoUnit) => {
        this.selectedInfoUnit = selectedInfoUnit;
        if (!this.selectedInfoUnit && !this.showGrid) {
          this.showGrid = true;
        }

        this.handleInfoUnitSelection();
      });
  }

  private getInformationUnits$(): Observable<InformationUnit[]> {
    return this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(
        map((infoUnits: InformationUnit[]) =>
          infoUnits
            .filter((iu) => !iu.hiddenOnUpv)
            .sort((a: InformationUnit, b: InformationUnit) => Number(a.paused) - Number(b.paused)),
        ),
      );
  }

  private loadInformationUnitByParams(): void {
    combineLatest([this.route.queryParams, this.getInformationUnits$()])
      .pipe(
        untilDestroyed(this),
        filter(([params, infoUnits]) => !!infoUnits.length),
        take(1),
      )
      .subscribe(([params, infoUnits]) => {
        const infoUnitId = params ? +params.infoUnitId : null;
        console.warn('loadInformationUnitByParams', infoUnitId)
        if (infoUnitId) {
          const findInfoUnit = infoUnits.find((infoUnit) => infoUnit.id === infoUnitId);
          console.warn('findInfoUnit', findInfoUnit);
          if (!findInfoUnit) {
            this.infoUnitFacadeService.loadSelectedInfoUnit(infoUnitId);
          } else {
            this.infoUnitFacadeService.updateSelectedInfoUnit(findInfoUnit);
          }
        } else {
          this.infoUnitFacadeService.loadSelectedInfoUnit(infoUnits[0].id);
          this.addRouteParamsToUrl(infoUnits[0].id, infoUnits[0].status);
        }
      });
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
    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  public onFilter(filters) {
    const params = { ...this.route.snapshot.queryParams };
    if (filters.statusId) {
      params.statusId = filters.statusId.join(',');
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
