import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BankWizardComponent } from '@app/shared/components/bank-wizard/bank-wizard.component';
import {
  BankWizardData,
  STORED_BANK_UPDATE_WIZARD_ACTION_ITEM,
  STORED_BANK_UPDATE_WIZARD_DATA,
  STORED_BANK_UPDATE_WIZARD_OPEN_STATE,
  STORED_BANK_UPDATE_WIZARD_PROCESSING,
} from '@app/shared/constants/bank-update-wizard.constants';
import { State } from '@app/shared/models';
import { ActionItem, ActionItemsEnum } from '@app/shared/models/actionItems.model';
import { ActionItemsTriggerBankLogin } from '@app/store/action-items';
import { Store } from '@ngrx/store';
import { BehaviorSubject } from 'rxjs';
import { LocalStoreService } from './local-store.service';

@Injectable({
  providedIn: 'root',
})
export class BankUpdateWizardService {
  public dialogRef: MatDialogRef<BankWizardComponent>;

  public isBankUpdateProcessing$ = new BehaviorSubject<boolean>(false);

  private isBankUpdateWizardOpen = false;

  private selectedActionItem: ActionItem = null;

  constructor(
    private dialog: MatDialog,
    private localStorageService: LocalStoreService,
    private store: Store<State>,
  ) {}

  public getSelectedActionItem(): ActionItem {
    return this.selectedActionItem;
  }

  public triggerBankLogin(): void {
    this.store.dispatch(ActionItemsTriggerBankLogin({ actionItemId: this.selectedActionItem.id }));
  }

  public closeBankUpdateWizard(): void {
    this.resolveBankUpdateWizardActionItem();
    this.dialogRef?.close();
  }

  public safeCloseBankUpdateWizard(forceClose = false): void {
    if (!forceClose && this.getBankUpdateWizardProcessing()) {
      return;
    }

    this.resolveBankUpdateWizardActionItem();
    this.dialogRef?.close();
  }

  public handleExisintActionItem(actionItems: ActionItem[]): void {
    const getSavedActionItemFromStorage = this.getSavedActionItemFromStorage();
    if (
      getSavedActionItemFromStorage?.id &&
      actionItems.some((actionItem) => actionItem.id === getSavedActionItemFromStorage?.id)
    ) {
      if (this.getBankUpdateWizardProcessing()) {
        this.setBankUpdateWizardProcessingState(true);
      }

      this.openBankUpdateWizard(getSavedActionItemFromStorage, actionItems);
    } else {
      const findSaveBankLoginActionItem = actionItems?.find(
        (actionItem) => actionItem.actionItemType === ActionItemsEnum.SAVE_BANK_LOGIN,
      );
      const findRenewBankLoginActionItem = actionItems?.find(
        (actionItem) => actionItem.actionItemType === ActionItemsEnum.RENEW_BANK_LOGIN,
      );

      const availableActionItem = findSaveBankLoginActionItem || findRenewBankLoginActionItem;

      if (availableActionItem) {
        this.resolveBankUpdateWizardActionItem();
        this.openBankUpdateWizard(availableActionItem, actionItems);
      }
    }
  }

  resolveBankUpdateWizardActionItem(): void {
    this.isBankUpdateProcessing$.next(false);
    this.isBankUpdateWizardOpen = false;
    this.selectedActionItem = null;

    this.localStorageService.removePersisted(STORED_BANK_UPDATE_WIZARD_DATA);
  }

  public openBankUpdateWizard(
    actionItem: ActionItem = this.selectedActionItem,
    actionItems: ActionItem[] = [],
  ): void {
    if (this.isBankUpdateWizardOpen) {
      return;
    }
    this.setBankUpdateWizardOpenState(true);
    this.setActionItem(actionItem);

    const findSaveBankLoginActionItem = actionItems.find(
      (item) => item.actionItemType === ActionItemsEnum.SAVE_BANK_LOGIN,
    );

    const actionItemToUpdate = findSaveBankLoginActionItem || actionItem;
    this.dialogRef = this.dialog.open(BankWizardComponent, {
      width: '570px',
      data: actionItemToUpdate,
      disableClose: true,
    });
  }

  private setActionItem(actionItem: ActionItem = null): void {
    this.selectedActionItem = actionItem;
    this.updateWizardDataInStorage(STORED_BANK_UPDATE_WIZARD_ACTION_ITEM, actionItem);
  }

  private setBankUpdateWizardOpenState(state: boolean): void {
    this.isBankUpdateWizardOpen = state;
    this.updateWizardDataInStorage(STORED_BANK_UPDATE_WIZARD_OPEN_STATE, state);
  }

  public setBankUpdateWizardProcessingState(state: boolean): void {
    this.isBankUpdateProcessing$.next(state);
    this.updateWizardDataInStorage(STORED_BANK_UPDATE_WIZARD_PROCESSING, state);
  }

  private updateWizardDataInStorage(property: string, value): void {
    const bankUpdateWizardData = this.getBankUpdateWizardData();
    bankUpdateWizardData[property] = value;

    this.localStorageService.persist(STORED_BANK_UPDATE_WIZARD_DATA, JSON.stringify(bankUpdateWizardData));
  }

  public getBankUpdateWizardOpenState(): boolean {
    const bankUpdateWizardData = this.getBankUpdateWizardData();
    return bankUpdateWizardData[STORED_BANK_UPDATE_WIZARD_OPEN_STATE];
  }

  public getBankUpdateWizardProcessing(): boolean {
    const bankUpdateWizardData = this.getBankUpdateWizardData();
    return bankUpdateWizardData[STORED_BANK_UPDATE_WIZARD_PROCESSING];
  }

  public getSavedActionItemFromStorage(): ActionItem {
    const bankUpdateWizardData = this.getBankUpdateWizardData();
    return bankUpdateWizardData[STORED_BANK_UPDATE_WIZARD_ACTION_ITEM];
  }

  public getBankUpdateWizardData(): BankWizardData {
    return JSON.parse(this.localStorageService.getPersisted(STORED_BANK_UPDATE_WIZARD_DATA) || '{}');
  }
}
