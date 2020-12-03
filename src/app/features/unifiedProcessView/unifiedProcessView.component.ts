import { PartnerService } from './../../core/services/partner.service';
import {Component, OnDestroy, OnInit, ViewChild, HostListener} from '@angular/core';
import {Observable, of, Subscription} from 'rxjs';
import {distinctUntilChanged, filter, takeWhile} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import Debounce from 'debounce-decorator';
import {ActivatedRoute} from '@angular/router';
import {InformationUnit, JournalEntry, Partner, User, RefObject, CostCenter} from '@app/core/models';
import * as actions from './unifiedProcessView.actions';
import {getJournalEntries, getSelectedInformationUnit, getSelectedMultipleInformationUnits} from './unifiedProcessView.selectors';
import {InfoUnitFormComponent} from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {InfoUnitService, NotificationService} from '@app/core/services';
import {Account, AccountType} from '@app/core/models';
import {
  getBookingAccounts,
  getInfoUnitIsBumped,
  getRefObjectsAccountsLoading,
  getTaxAccounts,
  getRefObjectsAll,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  EntityActions,
  getInfoUnitsIsLoading,
  getInfoUnitsByStatusRange
} from '@app/core/entities';
import {canUpload} from '@app/core/store/user';

@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss']
})
export class UnifiedProcessViewComponent implements OnInit, OnDestroy {

  isLoading$: Observable<boolean>;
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
  journalEntries: JournalEntry[] = [];
  refObjects: RefObject[];
  accounts: Account[];
  taxAccounts: Account[];
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  paramInfoUnitId: number;

  private subscription: Subscription = new Subscription();
  private subscribedRefObjectId: number = null;

  private REF_OBJ_TO_ACCOUNT_TYPE_MAP = {
    REF_PERSON: 'isRefPersonAccount',
    REF_ESTATE: 'isRefEstateAccount',
    REF_ENTERPRISE: 'isRefEnterpriseAccount'
  };

  @ViewChild(InfoUnitFormComponent, {static: false})
  private infoUnitForm: InfoUnitFormComponent;

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private partnerService: PartnerService,
    private route: ActivatedRoute
  ) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    const infoUnitSubscription = store.select(getInfoUnitsByStatusRange, {min: 0, max: 499}).subscribe((infoUnits: InformationUnit[]) => {
      this.informationUnits = infoUnits.sort((a: any, b: any) => a.paused - b.paused);
      if (this.informationUnits.length && !this.selectedInfoUnit) {
        this.store.dispatch(actions.selectInformationUnit({id: this.paramInfoUnitId || this.informationUnits[0].id}));
      }
    });

    this.isLoading$ = store.select(getInfoUnitsIsLoading);
    this.isLoadingAccounts$ = this.store.select(getRefObjectsAccountsLoading);
    this.canUpload$ = this.store.select(canUpload);
    this.isBumped$ = store.select(getInfoUnitIsBumped);
    const selectedInfoUnitSubscription = store.select(getSelectedInformationUnit)
      .subscribe(selectedInfoUnit => {
        this.selectedInfoUnit = selectedInfoUnit;
        this.handleInfoUnitSelection(this.selectedInfoUnit);
      });
    const selectedMultipleInfoUnitsSubscription = store.select(getSelectedMultipleInformationUnits)
      .subscribe(selectedMultipleInfoUnits => {
        this.selectedMultipleInfoUnits = selectedMultipleInfoUnits;
      });
    const journalEntriesSubscription = store.select(getJournalEntries)
      .subscribe(journalEntries => {
        this.journalEntries = journalEntries || [];
      });
    // compare with distinctUntilChanged to avoid multiple calls
    const refObjectsSubscription = store.select(getRefObjectsAll)
      .pipe(distinctUntilChanged((prev, curr) => prev.length === curr.length))
      .subscribe(refObjects => {
        this.refObjects = refObjects;
        if (this.selectedInfoUnit) {
          this.handleInfoUnitSelection(this.selectedInfoUnit);
        }
      });
    const routeSubscription = this.route.queryParams.subscribe(params => {
      if (params.infoUnitId) {
        this.paramInfoUnitId = params.infoUnitId;
        this.store.dispatch(actions.selectInformationUnit({id: this.paramInfoUnitId}));
      }
    });
    this.subscription
      .add(selectedInfoUnitSubscription)
      .add(selectedMultipleInfoUnitsSubscription)
      .add(journalEntriesSubscription)
      .add(refObjectsSubscription)
      .add(infoUnitSubscription)
      .add(routeSubscription);
  }

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event) {
    if (this.infoUnitWasChanged) {
      $event.preventDefault();
      // for legacy browsers that supports customized message
      $event.returnValue = 'You have unsaved changes in active infoUnit. Do you really want to close the window?';
    }
    return $event;
  }

  ngOnInit() {
  }

  handleInitJournalEntries(selectedInfoUnit) {
    if (selectedInfoUnit.accounting.bookingIds.length) {
      this.store.dispatch(actions.loadJournalEntries({infoUnitId: selectedInfoUnit.id}));
    } else {
      this.store.dispatch(actions.clearJournalEntries());
    }
  }

  handleInitAccounts(selectedInfoUnit) {
    if (selectedInfoUnit.refObjectId) {
      const { refObjectId, partnerId } = selectedInfoUnit;

      if (this.subscribedRefObjectId !== refObjectId && this.refObjects && this.refObjects.length) {

        this.subscribedRefObjectId = refObjectId;
        this.refObjectTypeWasChanged = false;

        const selectedRefObjectNodeType = this.refObjects.find(
            refObject => refObject.id === refObjectId
          ).nodeType;

        const accountSubscription = this.store.select(getBookingAccounts, {id: refObjectId})
          .pipe(
            takeWhile(() => this.subscribedRefObjectId === refObjectId),
            filter(item => !!item)
          )
          .subscribe(accounts => {
            const targetAccountType = this.REF_OBJ_TO_ACCOUNT_TYPE_MAP[selectedRefObjectNodeType];
            const infoUnitPartnerName = this.partnerService.getPartnerName(partnerId);

            this.accounts = accounts.filter(
              account =>
              (targetAccountType && account[targetAccountType]) ||
                ((account.accountType === AccountType.CREDITOR ||
                  account.accountType === AccountType.DEBTOR) &&
                  account.name !== infoUnitPartnerName
                && account.accountNumber >= 5000)
            );
          });
        const taxAccountSubscription = this.store.select(getTaxAccounts, {id: refObjectId})
          .pipe(takeWhile(() => this.subscribedRefObjectId === refObjectId))
          .subscribe(taxAccounts => this.taxAccounts = [...taxAccounts]);

        this.subscription
          .add(accountSubscription)
          .add(taxAccountSubscription)
      }
    }
  }

  confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService
        .open('You have unsaved changes in active infoUnit. Do you want to continue navigation and discard changes?');
    } else {
      return true;
    }
  }

  selectInfoUnit(informationUnit: InformationUnit) {
    if (this.infoUnitWasChanged) {
      const saveDialogSubscription = this.confirmDialogService
        .open('You have unsaved changes in active infoUnit. Do you want to continue and discard changes?')
        .subscribe(result => {
          if (result) {
            this.selectSingleInfoUnit(informationUnit);
          }
        });
      this.subscription.add(saveDialogSubscription);
    } else {
      this.selectSingleInfoUnit(informationUnit);
    }
  }

  private selectSingleInfoUnit(informationUnit: InformationUnit) {
    const {id} = informationUnit;
    this.store.dispatch(actions.selectInformationUnit({id}));
  }

  selectMultipleInfoUnits(informationUnit: InformationUnit) {
    const {id} = informationUnit;
    this.store.dispatch(actions.selectMultipleInformationUnits({id}));
  }

  togglePreviewMode() {
    this.showGrid = !this.showGrid;
  }

  selectNextInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({order: 1}));
  }

  selectPrevInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({order: -1}));
  }

  deleteInfoUnits(infoUnits) {
    this.confirmDialogService
      .afterConfirm('Wollen Sie das Dokument wirklich löschen?', () => this.infoUnitService.deleteInfoUnits(infoUnits))
      .subscribe(
        () => this.notificationService.open('Information unit deleted successfully'),
        error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
      );
  }

  saveInfoUnit() {
    if (this.selectedMultipleInfoUnits.length > 1) {
      const saveDialogSubscription = this.confirmDialogService
        .open('Any changes will be applied to all selected infoUnits. Existing data will be overridden. Do you want to continue?')
        .subscribe(result => {
          if (result) {
            if (this.infoUnitForm.getJournalEntries().isFormChanged && this.journalEntries && this.journalEntries.length > 0) {
              const deleteJournalEntriesSub =
                this.infoUnitService.deleteJournalEntries(this.journalEntries.map(journalEntry => journalEntry.id))
                .subscribe(() => {});
              this.subscription.add(deleteJournalEntriesSub);
            }
            this.selectedMultipleInfoUnits.forEach(infoUnit => {
              this.infoUnitForm.saveInfoUnit(
                this.infoUnitForm.getCurrentFormStatus() > infoUnit.status ? this.infoUnitForm.getCurrentFormStatus() : infoUnit.status,
                infoUnit.id
              )
                .then(() => this.notificationService.open('Information units are saved successfully'))
                .catch(
                  errorData => errorData ? this.notificationService.open(
                    errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail') : null
                );
            });
          }
        });
      this.subscription.add(saveDialogSubscription);
    } else {
      this.infoUnitForm.saveInfoUnit(this.infoUnitForm.getCurrentFormStatus())
        .then(() => this.notificationService.open('Information units are saved successfully'))
        .catch(
          errorData => errorData ? this.notificationService.open(
            errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail') : null
        );
    }
  }

  onChangePartnerName(isExist) {
    this.isPartnerNameExist = isExist;
  }

  handleInfoUnitChangedState(isChanged) {
    this.infoUnitWasChanged = isChanged;
  }

  onSelectRefObject(refObjectId) {
    if (this.subscribedRefObjectId !== refObjectId && this.refObjects && this.refObjects.length) {
      const selectedRefObjectNodeType = this.selectedInfoUnit && this.selectedInfoUnit.refObjectId
        ? this.refObjects.find(
          refObject => refObject.id === this.selectedInfoUnit.refObjectId
        ).nodeType
        : null;
      const newRefObjectNodeType = this.selectedInfoUnit
        ? this.refObjects.find(refObject => refObject.id === refObjectId).nodeType
        : null;

      const isRefObjectTypeChanged = newRefObjectNodeType !== selectedRefObjectNodeType;
      this.refObjectTypeWasChanged = selectedRefObjectNodeType !== null && isRefObjectTypeChanged;
    }
    this.getCostCenters(refObjectId);
  }

  @Debounce(10)
  getCostCenters(refObjectId) {
    if (refObjectId) {
      this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
      this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId, refObjectId);
      this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId, refObjectId);
    } else {
      this.costCenters1$ = of([]);
      this.costCenters2$ = of([]);
    }
  }

  @Debounce(5)
  private handleInfoUnitSelection(selectedInfoUnit) {
    if (selectedInfoUnit) {
      this.handleInitJournalEntries(selectedInfoUnit);
      this.handleInitAccounts(selectedInfoUnit);
      this.getComments(selectedInfoUnit);
    }
  }

  getComments(selectedInfoUnit) {
    this.store.dispatch(actions.infoUnitCommentsLoad({infoUnitId: selectedInfoUnit.id}));
  }

  ngOnDestroy() {
    this.store.dispatch(actions.selectInformationUnit({id: null}));
    this.subscription.unsubscribe();
  }
}
