import { Component, OnDestroy, ViewChild, HostListener } from '@angular/core';
import { Observable, of } from 'rxjs';
import { filter, takeWhile } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute } from '@angular/router';
import { InfoUnitFormComponent } from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {
  AccountService,
  InfoUnitService,
  NotificationService,
  PartnerService,
  RefObjectService,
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
import { canUpload } from '@app/core/store/user';
import {
  InformationUnit,
  JournalEntry,
  RefObject,
  CostCenter,
  Account,
  AccountType,
  InfoUnitStatus,
} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  getIsLoadingComments,
  getIsJournalEntriesLoading,
  getJournalEntries,
  getSelectedInformationUnit,
  getSelectedMultipleInformationUnits,
} from './unifiedProcessView.selectors';

import * as actions from './unifiedProcessView.actions';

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

  journalEntries: JournalEntry[] = [];

  refObjects: RefObject[];

  accounts: Account[];

  taxAccounts: Account[];

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  paramInfoUnitId: number;

  private subscribedRefObjectId: number = null;

  private REF_OBJ_TO_ACCOUNT_TYPE_MAP = {
    REF_PERSON: 'isRefPersonAccount',
    REF_ESTATE: 'isRefEstateAccount',
    REF_ENTERPRISE: 'isRefEnterpriseAccount',
  };

  infoUnitRequestsLoadings$ = [
    this.store.select(getIsJournalEntriesLoading),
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
    private partnerService: PartnerService,
    private refObjectService: RefObjectService,
    private accountService: AccountService,
    private route: ActivatedRoute,
  ) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    store
      .select(getInfoUnitsByStatusRange, {
        min: InfoUnitStatus.CREATED,
        max: InfoUnitStatus.PAYMENT_APPROVED,
      })
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits: InformationUnit[]) => {
        this.informationUnits = infoUnits.sort(
          (a: any, b: any) => a.paused - b.paused,
        );
        // Set selectedInfoUnit to first one infoUnit if there are infoUnits and no selectedInfoUnit
        if (this.informationUnits.length && !this.selectedInfoUnit) {
          const paramInfoUnitId = this.informationUnits.some(
            (item) => item.id === this.paramInfoUnitId,
          )
            ? this.paramInfoUnitId
            : null;
          this.store.dispatch(
            actions.selectInformationUnit({
              id: paramInfoUnitId || this.informationUnits[0].id,
            }),
          );
          if (!paramInfoUnitId) {
            [this.selectedInfoUnit] = this.informationUnits;
          }
        }
        // Set selectedInfoUnit to null if no infoUnits and there is selectedInfoUnit
        if (!this.informationUnits.length && this.selectedInfoUnit) {
          this.store.dispatch(actions.selectInformationUnit({ id: null }));
        }
      });

    this.isLoading$ = store.select(getInfoUnitsIsLoading);
    this.isInfoUnitUpdating$ = store.select(getInfoUnitIsUpdating);
    this.isLoadingAccounts$ = this.refObjectService.isLoadingRefObjAccounts$;
    this.canUpload$ = this.store.select(canUpload);
    this.isBumped$ = store.select(getInfoUnitIsBumped);
    store
      .select(getSelectedInformationUnit)
      .pipe(untilDestroyed(this))
      .subscribe((selectedInfoUnit) => {
        this.selectedInfoUnit = selectedInfoUnit;
        this.handleInfoUnitSelection(this.selectedInfoUnit);
      });
    store
      .select(getSelectedMultipleInformationUnits)
      .pipe(untilDestroyed(this))
      .subscribe((selectedMultipleInfoUnits) => {
        this.selectedMultipleInfoUnits = selectedMultipleInfoUnits;
      });
    store
      .select(getJournalEntries)
      .pipe(untilDestroyed(this))
      .subscribe((journalEntries) => {
        this.journalEntries = journalEntries || [];
      });

    this.refObjects = this.refObjectService.refObjects;
    if (this.selectedInfoUnit) {
      this.handleInfoUnitSelection(this.selectedInfoUnit);
    }

    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.paramInfoUnitId = +params.infoUnitId;
      if (
        this.informationUnits.some((item) => item.id === this.paramInfoUnitId)
      ) {
        this.store.dispatch(
          actions.selectInformationUnit({ id: this.paramInfoUnitId }),
        );
      }
    });
  }

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event) {
    if (this.infoUnitWasChanged) {
      $event.preventDefault();
      // for legacy browsers that supports customized message
      $event.returnValue = 'You have unsaved changes in active infoUnit. Do you really want to close the window?'; // eslint-disable-line
    }
    return $event;
  }

  handleInitJournalEntries(selectedInfoUnit) {
    if (selectedInfoUnit.accounting.bookingIds.length) {
      this.store.dispatch(
        actions.loadJournalEntries({ infoUnitId: selectedInfoUnit.id }),
      );
    } else {
      this.store.dispatch(actions.clearJournalEntries());
    }
  }

  async handleInitAccounts() {
    const { refObjectId } = this.selectedInfoUnit;
    if (refObjectId) {
      if (
        this.subscribedRefObjectId !== refObjectId &&
        this.refObjects &&
        this.refObjects.length
      ) {
        this.subscribedRefObjectId = refObjectId;
        this.refObjectTypeWasChanged = false;

        const selectedRefObjectNodeType = this.refObjects.find(
          (refObject) => refObject.id === refObjectId,
        ).nodeType;

        this.accountService
          .getBookingAccounts(refObjectId)
          .pipe(
            untilDestroyed(this),
            takeWhile(() => this.subscribedRefObjectId === refObjectId),
            filter((item) => !!item),
          )
          .subscribe((accounts) => {
            const targetAccountType = this.REF_OBJ_TO_ACCOUNT_TYPE_MAP[
              selectedRefObjectNodeType
            ];
            const infoUnitPartnerName = this.partnerService.getPartnerName(
              this.selectedInfoUnit.partnerId,
            );

            this.accounts = accounts.filter(
              (account) =>
                (targetAccountType && account[targetAccountType]) ||
                ((account.accountType === AccountType.CREDITOR ||
                  account.accountType === AccountType.DEBTOR) &&
                  account.name !== infoUnitPartnerName &&
                  account.accountNumber >= 5000),
            );
          });

        this.taxAccounts = await this.accountService.getTaxAccounts();
      }
    }
  }

  confirmRedirect(): boolean | Observable<boolean> {
    if (this.infoUnitWasChanged) {
      return this.confirmDialogService.open(
        'views.dialogues.confirmUnsavedInfoUnitChange',
      );
    }
    return true;
  }

  selectInfoUnit(informationUnit: InformationUnit) {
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
    if (
      this.selectedInfoUnit &&
      informationUnit &&
      this.selectedInfoUnit.id !== informationUnit.id
    ) {
      this.store.dispatch(
        actions.selectInformationUnit({ id: informationUnit.id }),
      );
    }
  }

  selectMultipleInfoUnits(informationUnit: InformationUnit) {
    const { id } = informationUnit;
    this.store.dispatch(actions.selectMultipleInformationUnits({ id }));
  }

  togglePreviewMode() {
    this.showGrid = !this.showGrid;
  }

  selectNextInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({ order: 1 }));
  }

  selectPrevInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({ order: -1 }));
  }

  deleteInfoUnits(infoUnits) {
    this.confirmDialogService
      .afterConfirm('views.dialogues.deleteInfoUnits', () =>
        this.infoUnitService.deleteInfoUnits(infoUnits),
      )
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        // Set selectedInfoUnit to null if no infoUnits and set to first one infoUnit otherwise
        this.store.dispatch(
          actions.selectInformationUnit({
            id: this.informationUnits.length
              ? this.informationUnits[0].id
              : null,
          }),
        );
        return this.notificationService.open(
          'views.notifications.infoUnitDeleteSuccess',
        );
      });
  }

  saveInfoUnit() {
    if (this.selectedMultipleInfoUnits.length > 1) {
      this.confirmDialogService
        .open('views.dialogues.confirmMultipleInfoUnitsChange')
        .pipe(untilDestroyed(this))
        .subscribe((result) => {
          if (result) {
            if (
              this.infoUnitForm.getJournalEntries().isFormChanged &&
              this.journalEntries &&
              this.journalEntries.length > 0
            ) {
              this.infoUnitService
                .deleteJournalEntries(
                  this.journalEntries.map((journalEntry) => journalEntry.id),
                )
                .pipe(untilDestroyed(this))
                .subscribe(() => {});
            }
            this.selectedMultipleInfoUnits.forEach((infoUnit) => {
              this.infoUnitForm
                .saveInfoUnit(
                  this.infoUnitForm.getCurrentFormStatus() > infoUnit.status
                    ? this.infoUnitForm.getCurrentFormStatus()
                    : infoUnit.status,
                  infoUnit.id,
                )
                .then(() =>
                  this.notificationService.open(
                    'views.notifications.infoUnitSaveSuccess',
                  ),
                );
            });
          }
        });
    } else {
      const status = this.infoUnitForm.getCurrentFormStatus();
      if (!this.infoUnitForm.canSaveInfoUnit(status)) {
        return;
      }
      this.infoUnitForm
        .saveInfoUnit(status)
        .then(() =>
          this.notificationService.open(
            'views.notifications.infoUnitSaveSuccess',
          ),
        );
    }
  }

  handleInfoUnitChangedState(isChanged) {
    this.infoUnitWasChanged = isChanged;
  }

  onSelectRefObject(refObjectId) {
    if (
      this.subscribedRefObjectId !== refObjectId &&
      this.refObjects &&
      this.refObjects.length
    ) {
      const selectedRefObjectNodeType =
        this.selectedInfoUnit &&
        this.refObjectService.getRefObjectType(
          this.selectedInfoUnit.refObjectId,
        );
      const newRefObjectNodeType =
        this.selectedInfoUnit &&
        this.refObjectService.getRefObjectType(refObjectId);
      const isRefObjectTypeChanged =
        newRefObjectNodeType !== selectedRefObjectNodeType;
      this.refObjectTypeWasChanged =
        selectedRefObjectNodeType !== null && isRefObjectTypeChanged;
    }
  }

  getCostCenters(refObjectId) {
    if (refObjectId) {
      this.store.dispatch(
        EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }),
      );
      this.costCenters1$ = this.store.select(
        getCostCenters1byRefObjectId,
        refObjectId,
      );
      this.costCenters2$ = this.store.select(
        getCostCenters2byRefObjectId,
        refObjectId,
      );
    } else {
      this.costCenters1$ = of([]);
      this.costCenters2$ = of([]);
    }
  }

  private handleInfoUnitSelection(selectedInfoUnit) {
    if (selectedInfoUnit) {
      this.handleInitJournalEntries(selectedInfoUnit);
      this.handleInitAccounts();
      this.getComments(selectedInfoUnit);
      this.getCostCenters(selectedInfoUnit.refObjectId);
    }
  }

  getComments(selectedInfoUnit) {
    this.store.dispatch(
      actions.infoUnitCommentsLoad({ infoUnitId: selectedInfoUnit.id }),
    );
  }

  ngOnDestroy() {
    this.store.dispatch(actions.selectInformationUnit({ id: null }));
  }
}
