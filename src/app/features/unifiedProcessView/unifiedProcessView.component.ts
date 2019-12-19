import {Observable, Subscription} from 'rxjs';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {InformationUnit, Partner} from '@app/core/models';
import * as actions from './unifiedProcessView.actions';
import {
  getInformationUnits,
  getJournalEntries,
  getSelectedInformationUnit,
  getAccounts,
  getIsLoadingAccounts,
  getCopyDetailsForm,
  getIsLoading
} from './unifiedProcessView.selectors';
import {InfoUnitFormComponent} from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import {ConfirmDialogService, InfoUnitService, NotificationService} from '@app/core/services';
import {Account, RefObject} from '@app/core/models';
import {getInfoUnitIsBumped, getPartnersAll, getRefObjectsAll} from '@app/core/entities';
import {PartnersActions} from '@app/core/entities/partners';

@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss']
})
export class UnifiedProcessViewComponent implements OnInit, OnDestroy {
  informationUnits$: Observable<InformationUnit[]>;
  refObjects$: Observable<RefObject[]>;
  selectedInfoUnit: InformationUnit;
  showGrid = true;
  isPartnerNameExist = false;
  journalEntries$: Observable<any>;
  accounts: Account[];
  isLoading$: Observable<boolean>;
  isBumped$: Observable<boolean>;
  isLoadingAccounts$: Observable<boolean>;
  copyDetailsForm: any;
  partners$: Observable<Partner[]>;

  private subscription: Subscription = new Subscription();

  @ViewChild(InfoUnitFormComponent, {static: false})
  private infoUnitForm: InfoUnitFormComponent;

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService
  ) {
    this.store.dispatch(actions.loadInformationUnits());
    this.informationUnits$ = store.select(getInformationUnits);
    this.isLoading$ = store.select(getIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);
    this.partners$ = this.store.select(getPartnersAll);
    this.isBumped$ = store.select(getInfoUnitIsBumped);
    store.dispatch(PartnersActions.PartnersLoad());
    const accountsSubscription = store.select(getAccounts)
      .subscribe(accounts => this.accounts = accounts.filter(account => account.accountNumber >= 5000));
    const copyDetailsFormSubscription = store.select(getCopyDetailsForm)
      .subscribe(copyDetailsForm => this.copyDetailsForm = copyDetailsForm);
    const selectedInfoUnitSubscription = store.select(getSelectedInformationUnit)
      .subscribe(selectedInfoUnit => {
      this.selectedInfoUnit = selectedInfoUnit;
      if (this.selectedInfoUnit) {
        this.handleInitJournalEntries(selectedInfoUnit);
        this.handleInitAccounts(selectedInfoUnit);
      }
    });
    this.journalEntries$ = store.select(getJournalEntries);
    this.subscription.add(selectedInfoUnitSubscription).add(accountsSubscription).add(copyDetailsFormSubscription);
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
      this.onSelectRefObject(selectedInfoUnit.refObjectId);
    } else {
      this.store.dispatch(actions.clearAccounts());
    }
  }

  selectInfoUnit(informationUnit: InformationUnit) {
    const {id} = informationUnit;
    this.store.dispatch(actions.selectInformationUnit({id}));
    if (this.copyDetailsForm) {
      this.store.dispatch(actions.clearCopyDetailsForm());
    }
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

  deleteInfoUnit(infoUnit) {
    this.confirmDialogService
      .afterConfirm('Wollen Sie das Dokument wirklich löschen?', () => this.infoUnitService.delete(infoUnit))
      .subscribe(
        () => this.notificationService.open('Information unit deleted successfully'),
        error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
      );
  }

  saveInfoUnit() {
    this.infoUnitService.saveInfoUnit(
      this.infoUnitForm.getFormValues(),
      this.infoUnitForm.getJournalEntries(),
      this.infoUnitForm.getPartner(),
      this.isPartnerNameExist,
      this.infoUnitForm.getFormValues().status
    ).subscribe(
      () => this.notificationService.open('Information unit saved successfully'),
      errorData => this.notificationService.open(
        errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail')
    );
  }

  onChangePartnerName(isExist) {
    this.isPartnerNameExist = isExist;
  }

  onSelectRefObject(refObjectId) {
    this.store.dispatch(actions.loadAccounts({refObjectId}));
    this.isLoadingAccounts$ = this.store.select(getIsLoadingAccounts);
  }

  ngOnDestroy() {
    this.store.dispatch(actions.selectInformationUnit({id: null}));
    this.subscription.unsubscribe();
  }
}
