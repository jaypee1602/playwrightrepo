import { Component, OnDestroy, ViewChild, HostListener } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { filter, map, take, takeWhile } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute, Router } from '@angular/router';
import { InfoUnitFormComponent } from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {
  AccountService,
  InfoUnitService,
  NotificationService,
  RefObjectService,
  JournalEntryService,
} from '@app/core/services';
import {
  getInfoUnitIsBumped,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  EntityActions,
  getInfoUnitsIsLoading,
  getInfoUnitsByStatusRange,
  getInfoUnitIsUpdating,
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
  JournalEntrySourceType,
} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { routesList } from '@app/constants';
import { PaymentInstanceActions } from '@app/core/entities/paymentInstance';
import { PaymentInstanceFacadeService } from '@app/core/services/paymentInstance/payment-instance-facade.service';
import {
  getIsLoadingComments,
  getSelectedInformationUnit,
  getSelectedMultipleInformationUnits,
} from './unifiedProcessView.selectors';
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
export class UnifiedProcessViewComponent implements OnDestroy {
  isLoading$: Observable<boolean>;

  isInfoUnitUpdating$: Observable<boolean>;

  isBumped$: Observable<boolean>;

  canUpload$: Observable<boolean>;

  isLoadingAccounts$: Observable<boolean>;

  informationUnits: InformationUnit[] = [];

  selectedInfoUnit: InformationUnit;

  selectedMultipleInfoUnits: InformationUnit[] = [];

  showGrid = true;

  isPartnerNameExist = false;

  infoUnitWasChanged = false;

  refObjectTypeWasChanged = false;

  journalEntries: JournalEntry[];

  scheduledJournalEntries: any;

  paymentsForApproveAndValidate: any;

  refObjects: RefObject[];

  accounts: Account[];

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  private subscribedRefObjectId: number = null;

  infoUnitRequestsLoadings$ = [
    this.store.select(getInfoUnitIsUpdating),
    this.journalEntryService.isLoadingJournalEntries$,
    this.store.select(getCostCentersIsLoading),
    this.store.select(getIsLoadingComments),
  ];

  @ViewChild(InfoUnitFormComponent)
  private infoUnitForm: InfoUnitFormComponent;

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
  ) {
    this.isLoading$ = store.select(getInfoUnitsIsLoading);
    this.isInfoUnitUpdating$ = store.select(getInfoUnitIsUpdating);
    this.isLoadingAccounts$ = this.refObjectService.isLoadingRefObjAccounts$;
    this.canUpload$ = this.store.select(canUpload);
    this.isBumped$ = store.select(getInfoUnitIsBumped);

    this.getInformationUnits$()
      .pipe(untilDestroyed(this))
      .subscribe((informationUnits: InformationUnit[]) => {
        this.informationUnits = informationUnits;
      });

    store
      .select(getSelectedInformationUnit)
      .pipe(untilDestroyed(this))
      .subscribe((selectedInfoUnit) => {
        this.selectedInfoUnit = selectedInfoUnit;
        this.handleInfoUnitSelection();
      });

    store
      .select(getSelectedMultipleInformationUnits)
      .pipe(untilDestroyed(this))
      .subscribe((selectedMultipleInfoUnits) => {
        this.selectedMultipleInfoUnits = selectedMultipleInfoUnits;
      });

    this.refObjects = this.refObjectService.refObjects;
    if (this.selectedInfoUnit) {
      this.handleInfoUnitSelection();
    }
    this.selectInformationUnitByParams();
  }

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

  private handleInitJournalEntries(selectedInfoUnit) {
    // old
    const { id } = selectedInfoUnit;
    this.paymentInstanceFacadeService
      .getRegularJournalEntriesByInfoUnitId(id)
      .pipe(untilDestroyed(this))
      .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
      .subscribe((journalEntries) => {
        this.journalEntries = journalEntries;
        // if (journalEntries) {
        //   this.journalEntries = journalEntries;
        // }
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

    // if (selectedInfoUnit.accounting.bookingIds.length) {
    /// this.journalEntryService.loadJournalEntriesByInfoUnitId(id);
    //   this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(id);
    // }

    // if (selectedInfoUnit.accounting.regularPaymentInstanceId) {
    //   this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(id);
    // }

    // this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(id);

    // console.log('handleInitJournalEntries');
    // this.store.dispatch(PaymentInstanceActions.PaymentInstancesLoad({ informationUnitId: 1 }));

    // this.journalEntryService
    //   .getJournalEntriesByInfoUnitId(id)
    //   .pipe(untilDestroyed(this))
    //   .pipe(takeWhile(() => this.selectedInfoUnit?.id === id))
    //   .subscribe((journalEntries = []) => {
    //     this.journalEntries = [
    //       {
    //         id: 230,
    //         uuid: '0532a88c-e4c7-4a2d-a276-cdc0681e19ed',
    //         created: '2022-04-05T15:35:44.000+00:00',
    //         updated: null,
    //         refObjectId: 2,
    //         informationUnitId: 393,
    //         createdBy: 1,
    //         bookingDate: '2022-04-05',
    //         currency: 'EUR',
    //         debitPositions: [
    //           {
    //             id: 532,
    //             uuid: '57e2b6c3-8cb8-4997-b5e4-82cb673fa19d',
    //             created: '2022-04-05T15:35:44.000+00:00',
    //             updated: null,
    //             credit: false,
    //             bookingAccountId: 1386,
    //             amount: 150, // REGULAR
    //           },
    //         ],
    //         creditPositions: [
    //           {
    //             id: 531,
    //             uuid: '6f603e36-6edb-4fd1-99f1-e94f944dcd35',
    //             created: '2022-04-05T15:35:44.000+00:00',
    //             updated: null,
    //             credit: true,
    //             bookingAccountId: 1007,
    //             amount: 150,
    //           },
    //         ],
    //         documentDate: '2022-04-06',
    //         costCenter1Id: null,
    //         costCenter2Id: null,
    //         serviceDateStart: '2022-04-06',
    //         serviceDateEnd: null,
    //         sourceType: JournalEntrySourceType.UPV,
    //         status: 'CREATED',
    //         preliminaryVatReturnDate: '2022-01',
    //         cashBookTransactions: [],
    //         bookingNote1: null,
    //         bookingNote2: null,
    //         belegfeld1: null,
    //         belegfeld2: null,
    //         taxDeductionQuota: null,
    //       },
    //     ];
    //   });
  }

  async handleInitAccounts(): Promise<void> {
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

  confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService.open('views.dialogues.confirmUnsavedInfoUnitChange');
    }
    return true;
  }

  selectInfoUnit(informationUnit: InformationUnit): void {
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

  private selectSingleInfoUnit(informationUnit: InformationUnit) {
    if (informationUnit && this.selectedInfoUnit?.id !== informationUnit.id) {
      this.store.dispatch(actions.selectInformationUnit({ id: informationUnit.id }));
      this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(informationUnit.id);
      this.addRouteParamsToUrl(informationUnit.id);
    }
  }

  selectMultipleInfoUnits(informationUnit: InformationUnit): void {
    const { id } = informationUnit;
    this.store.dispatch(actions.selectMultipleInformationUnits({ id }));
  }

  handleInfoUnitWasShared(): void {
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

  togglePreviewMode(): void {
    this.showGrid = !this.showGrid;
  }

  selectNextInfoUnit(): void {
    this.store.dispatch(actions.selectNextInformationUnit({ order: 1 }));
  }

  selectPrevInfoUnit(): void {
    this.store.dispatch(actions.selectNextInformationUnit({ order: -1 }));
  }

  deleteInfoUnits(infoUnits: InformationUnit[]): void {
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

  saveInfoUnit(): void {
    if (this.selectedMultipleInfoUnits.length > 1) {
      this.confirmDialogService
        .open('views.dialogues.confirmMultipleInfoUnitsChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            // TODO: refactor that, because we will not get all infoUnits' journalEntries by infoUnitForm.getJournalEntries()
            // it's better find the other solution to remove them all
            // if (this.infoUnitForm.getJournalEntries().isFormChanged && this.journalEntries?.length > 0) {
            //   this.journalEntryService.deleteJournalEntries(
            //     this.journalEntries.map((journalEntry) => journalEntry.id),
            //   );
            // }
            // this.selectedMultipleInfoUnits.forEach(({ id }) => {
            //   this.infoUnitForm.proceed(undefined, { notify: true, id });
            // });
          }
        });
    } else {
      // this.infoUnitForm.proceed(undefined, { notify: true });
    }
  }

  handleInfoUnitChangedState(isChanged: boolean): void {
    this.infoUnitWasChanged = isChanged;
  }

  onSelectRefObject(refObjectId: number): void {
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

  getCostCenters(refObjectId: number, isLoading?: boolean): void {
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

  getComments(selectedInfoUnit: InformationUnit): void {
    this.store.dispatch(actions.infoUnitCommentsLoad({ infoUnitId: selectedInfoUnit.id }));
  }

  private deselectInfoUnit(): void {
    this.store.dispatch(actions.selectInformationUnit({ id: null }));
  }

  private addRouteParamsToUrl(infoUnitId) {
    this.router.navigate([routesList.unifiedProcessView], {
      queryParams: { infoUnitId },
      queryParamsHandling: 'merge',
    });
  }

  private getInformationUnits$(): Observable<InformationUnit[]> {
    return this.store
      .select(getInfoUnitsByStatusRange, {
        min: InfoUnitStatusString.CREATED,
        max: InfoUnitStatusString.PAYMENT_APPROVED,
      })
      .pipe(
        map((infoUnits: InformationUnit[]) =>
          infoUnits
            .filter((iu) => !iu.hiddenOnUpv)
            .sort((a: InformationUnit, b: InformationUnit) => Number(a.paused) - Number(b.paused)),
        ),
      );
  }

  private selectInformationUnitByParams(): void {
    combineLatest([this.route.queryParams, this.getInformationUnits$()])
      .pipe(
        untilDestroyed(this),
        filter(([params, infoUnits]) => !!infoUnits.length),
        take(1),
      )
      .subscribe(([params, infoUnits]) => {
        const infoUnitId = params ? +params.infoUnitId : null;
        const ifInfoUnitExists = infoUnits?.some((item) => item.id === infoUnitId);
        if (ifInfoUnitExists && infoUnitId) {
          this.store.dispatch(actions.selectInformationUnit({ id: infoUnitId }));
          this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(infoUnitId);
        }
        if (infoUnits?.length && !infoUnitId) {
          const defaultInfoUnitId = infoUnits[0]?.id;
          this.store.dispatch(actions.selectInformationUnit({ id: defaultInfoUnitId }));
          this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(defaultInfoUnitId);
          this.addRouteParamsToUrl(defaultInfoUnitId);
        }
      });
  }

  ngOnDestroy(): void {
    this.deselectInfoUnit();
  }
}
