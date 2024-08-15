import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  STORED_WIZARD_BANKS_AMOUNT,
  STORED_WIZARD_BANK_IMPORTING,
  STORED_WIZARD_DATA,
  STORED_WIZARD_EXPIRES,
  STORED_WIZARD_FAILED_BANK_IMPORT,
  STORED_WIZARD_OPEN_STATE,
  STORED_WIZARD_PROGRESS,
  STORED_WIZARD_REF_OBJECT,
  STORED_WIZARD_REMOVED_USER_IDS,
  STORED_WIZARD_SELECTED_USER_IDS,
  STORED_WIZARD_STEP,
  STORED_WIZARD_SUCCESSFUL_BANK_IMPORT,
} from '@app/shared/constants/store.constants';
import { WizardStep } from '@app/shared/constants/wizard.constants';
import { RefObject } from '@app/shared/models';
import { LocalStoreService } from '@app/shared/services/local';
import { BehaviorSubject } from 'rxjs';
import { FormWizardComponent } from './form-wizard.component'; // eslint-disable-line

@Injectable({
  providedIn: 'root',
})
export class FormWizardService {
  private readonly wizardExpirationDays = 14;

  public wizardStep = WizardStep;

  public dialogRef: MatDialogRef<FormWizardComponent>;

  public currentStep: string;

  public banksAreImporting$ = new BehaviorSubject<boolean>(this.getBankImportingState());

  public bankImportFailed$ = new BehaviorSubject<boolean>(false);

  constructor(
    private dialog: MatDialog,
    private storeService: LocalStoreService,
  ) {
    this.currentStep = this.getStep();
  }

  public openWizardComponent(): void {
    if (!this.existWizardData() || Date.now() > this.getExpirationWizardTime()) {
      const wizardData = {};
      wizardData[STORED_WIZARD_REF_OBJECT] = null;
      wizardData[STORED_WIZARD_STEP] = this.wizardStep.init;
      wizardData[STORED_WIZARD_PROGRESS] = 0;
      wizardData[STORED_WIZARD_EXPIRES] = this.getDateAfterSpecificDays(this.wizardExpirationDays);
      this.storeService.persist(STORED_WIZARD_DATA, JSON.stringify(wizardData));
    }

    this.dialogRef = this.dialog.open(FormWizardComponent, {
      enterAnimationDuration: '0ms',
      exitAnimationDuration: '0ms',
    });
  }

  private getDateAfterSpecificDays(days: number = this.wizardExpirationDays): number {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.getTime();
  }

  private getExpirationWizardTime(): number | null {
    return JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_EXPIRES] || null;
  }

  private updateWizardExpirationDate(): void {
    this.updateWizardDataInStorage(
      STORED_WIZARD_EXPIRES,
      this.getDateAfterSpecificDays(this.wizardExpirationDays),
    );
  }

  public closeWizardComponent(removeState = true): void {
    if (this.dialogRef) {
      this.dialogRef.close();
      if (removeState) {
        this.storeService.removePersisted(STORED_WIZARD_DATA);
      } else {
        this.updateWizardExpirationDate();
        this.updateWizardDataInStorage(STORED_WIZARD_OPEN_STATE, false);
      }
    }
  }

  public updateWizardDataInStorage(valueToUpdate: string, value: number | string | boolean | number[]): void {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    wizardData[valueToUpdate] = value;
    this.setWizardDataFromStore(wizardData);
  }

  saveWizardRefObject(refObject: RefObject) {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    wizardData[STORED_WIZARD_REF_OBJECT] = refObject.id;
    this.setWizardDataFromStore(wizardData);
  }

  getWizardRefObjectId(): number {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_REF_OBJECT];
  }

  public getWizardSelectedUserIds(): number[] {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_SELECTED_USER_IDS];
  }

  public getWizardRemovedUserIds(): number[] {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_REMOVED_USER_IDS];
  }

  public getBankImportingState(): boolean | null {
    return (
      JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_BANK_IMPORTING] || null
    );
  }

  public getBankImportFailedState(): boolean {
    return Boolean(
      JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_FAILED_BANK_IMPORT],
    );
  }

  public getBankImportSuccessState(): boolean {
    return Boolean(
      JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_SUCCESSFUL_BANK_IMPORT],
    );
  }

  public isSavedWizardDataInStorage(): boolean {
    return Boolean(this.storeService.getPersisted(STORED_WIZARD_DATA));
  }

  public getWizardDataFromStore(): string {
    return this.storeService.getPersisted(STORED_WIZARD_DATA) || '{}';
  }

  public setWizardDataFromStore(data) {
    this.storeService.persist(STORED_WIZARD_DATA, JSON.stringify(data));
  }

  public existWizardData(): boolean {
    return this.storeService.getPersisted(STORED_WIZARD_DATA) !== null;
  }

  public getWizardFormOpenState(): boolean {
    return (
      JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_OPEN_STATE] || false
    );
  }

  public getBanksSavedAmount(): boolean {
    return (
      JSON.parse(this.storeService.getPersisted(STORED_WIZARD_DATA))?.[STORED_WIZARD_BANKS_AMOUNT] || null
    );
  }

  public getProgress(): string {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_PROGRESS];
  }

  public setProgress(progress: number): void {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    wizardData[STORED_WIZARD_PROGRESS] = progress;
    this.setWizardDataFromStore(wizardData);
  }

  public getStep(): string {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_STEP];
  }

  public setStep(step: string): void {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    wizardData[STORED_WIZARD_STEP] = step;
    this.setWizardDataFromStore(wizardData);
    this.currentStep = step;
  }

  public getRefObjectId(): number {
    const wizardData = JSON.parse(this.getWizardDataFromStore());
    return wizardData[STORED_WIZARD_REF_OBJECT];
  }

  public removeRefObjectFromLocalStorage(refObjectId: number): void {
    if (this.getRefObjectId() === refObjectId) {
      this.storeService.removePersisted(STORED_WIZARD_DATA);
    }
  }
}
