import {Observable, Subscription} from 'rxjs';
import {Component, OnDestroy, OnInit, ViewChild, HostListener} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import Debounce from 'debounce-decorator';
import {InformationUnit, JournalEntry, Partner, User} from '@app/core/models';
import * as actions from './unifiedProcessView.actions';
import {
  getInformationUnits,
  getJournalEntries,
  getSelectedInformationUnit,
  getCopyDetailsForm,
  getIsLoading,
  getSelectedMultipleInformationUnits
} from './unifiedProcessView.selectors';
import {InfoUnitFormComponent} from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import {ConfirmDialogService, InfoUnitService, NotificationService} from '@app/core/services';
import {Account} from '@app/core/models';
import {
  getBookingAccounts,
  getInfoUnitIsBumped, getPartnersAll,
  getRefObjectsAccountsLoading, getTaxAccounts, getUsersAll
} from '@app/core/entities';
import {canUpload} from '@app/core/store/user';
import {UsersActions} from '@app/core/entities/users';
import {PartnersActions} from '@app/core/entities/partners';
import {ActivatedRoute} from '@angular/router';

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
  users$: Observable<User[]>;

  informationUnits: InformationUnit[] = [];
  selectedInfoUnit: InformationUnit;
  selectedMultipleInfoUnits: InformationUnit[] = [];
  showGrid = true;
  isPartnerNameExist = false;
  infoUnitWasChanged = false;
  journalEntries: JournalEntry[] = [];
  accounts: Account[];
  taxAccounts: Account[];
  copyDetailsForm: any;
  partners$: Observable<Partner[]>;
  filterInfoUnitsValue: {value: Partial<User>[], name: string};

  private subscription: Subscription = new Subscription();

  @ViewChild(InfoUnitFormComponent, {static: false})
  private infoUnitForm: InfoUnitFormComponent;

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) {
    this.store.dispatch(actions.loadInformationUnits());

    const infoUnitSubscription = store.select(getInformationUnits).subscribe((infoUnits: InformationUnit[]) => {
      this.informationUnits = infoUnits.sort((a: any, b: any) => a.paused - b.paused);
      if (this.informationUnits.length && !this.selectedInfoUnit) {
        const id = this.informationUnits[0].id;
        this.store.dispatch(actions.selectInformationUnit({id}));
      }
    });

    this.isLoading$ = store.select(getIsLoading);
    this.isLoadingAccounts$ = this.store.select(getRefObjectsAccountsLoading);
    this.canUpload$ = this.store.select(canUpload);
    this.isBumped$ = store.select(getInfoUnitIsBumped);
    const copyDetailsFormSubscription = store.select(getCopyDetailsForm)
      .subscribe(copyDetailsForm => this.copyDetailsForm = copyDetailsForm);
    const selectedInfoUnitSubscription = store.select(getSelectedInformationUnit)
      .subscribe(selectedInfoUnit => {
        this.selectedInfoUnit = selectedInfoUnit;
        this.handleInfoUnitSelection(this.selectedInfoUnit);
      });
    const selectedMultipleInfoUnitsSubscription = store.select(getSelectedMultipleInformationUnits)
      .subscribe(selectedMultipleInfoUnits => {
        this.selectedMultipleInfoUnits = selectedMultipleInfoUnits;
      });
    this.partners$ = this.store.select(getPartnersAll);
    const journalEntriesSubscription = store.select(getJournalEntries)
      .subscribe(journalEntries => {
        this.journalEntries = journalEntries;
      });
    this.users$ = this.store.select(getUsersAll);
    const routeSubscription = this.route.queryParams.subscribe(params => {
      if (params.userId) {
        this.filterInfoUnitsValue = {value: [{id: +params.userId}], name: 'userId'};
      }
    });
    this.subscription
      .add(selectedInfoUnitSubscription)
      .add(copyDetailsFormSubscription)
      .add(selectedMultipleInfoUnitsSubscription)
      .add(journalEntriesSubscription)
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
    this.store.dispatch(PartnersActions.PartnersLoad());
    this.store.dispatch(UsersActions.UsersLoad());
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
    }
  }

  confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService
        .open('You have unsaved changes in active infoUnit. Do you want to continue navigation and discard changes?')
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
    if (this.copyDetailsForm) {
      this.store.dispatch(actions.clearCopyDetailsForm());
    }
  }

  selectMultipleInfoUnits(informationUnit: InformationUnit) {
    const {id} = informationUnit;
    this.store.dispatch(actions.selectMultipleInformationUnits({id}));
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
              this.infoUnitService.saveInfoUnit(
                {...this.infoUnitForm.getFormValues(), id: infoUnit.id},
                this.infoUnitForm.getJournalEntries(),
                this.infoUnitForm.getPartner(),
                this.infoUnitForm.isPartnerNameExist,
                this.infoUnitForm.getCurrentFormStatus() > infoUnit.status ? this.infoUnitForm.getCurrentFormStatus() : infoUnit.status
              ).subscribe(
                () => this.notificationService.open('Information units are saved successfully'),
                errorData => this.notificationService.open(
                  errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail')
              );
            });
          }
        });
      this.subscription.add(saveDialogSubscription);
    } else {
      this.infoUnitService.saveInfoUnit(
        this.infoUnitForm.getFormValues(),
        this.infoUnitForm.getJournalEntries(),
        this.infoUnitForm.getPartner(),
        this.isPartnerNameExist,
        this.infoUnitForm.getCurrentFormStatus()
      ).subscribe(
        () => this.notificationService.open('Information unit saved successfully'),
        errorData => this.notificationService.open(
          errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail')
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
    const accountsSubscription = this.store.select(getBookingAccounts, {id: refObjectId})
      .subscribe(accounts => {
        if (accounts && accounts.length) {
          this.accounts = accounts.filter(account => !!account.upvAccount && account.accountNumber >= 5000);
        }
      });
    const taxAccountsSubscription = this.store.select(getTaxAccounts, {id: refObjectId})
      .subscribe(taxAccounts => this.taxAccounts = [...taxAccounts]);
    this.subscription.add(accountsSubscription).add(taxAccountsSubscription);
  }

  @Debounce(5)
  private handleInfoUnitSelection(selectedInfoUnit) {
    if (selectedInfoUnit) {
      this.handleInitJournalEntries(selectedInfoUnit);
      this.handleInitAccounts(selectedInfoUnit);
    }
  }

  ngOnDestroy() {
    this.store.dispatch(actions.selectInformationUnit({id: null}));
    this.subscription.unsubscribe();
  }
}
