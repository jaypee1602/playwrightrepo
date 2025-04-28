import { Component, EventEmitter, Inject, OnInit, Output, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin, Observable, skip } from 'rxjs';

import {
  Account,
  CostCenter,
  EditBookingDialogData,
  InformationUnit,
  InfoUnitStatusString,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
  PaymentInstanceStatusString,
  State,
} from '@app/shared/models';

import { InformationUnitsApiService, PaymentInstanceApiService } from '@app/shared/services/api';
import {
  InfoUnitFacadeService,
  JournalEntryFacadeService,
  PaymentInstanceFacadeService,
} from '@app/shared/services/facade';
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import {
  ConfirmDialogService,
  InfoUnitService,
  PartnerService,
  UtilsService,
} from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { getCostCentersAll } from '@app/store/entities/costCenters';
import * as journalEntryActions from '@app/store/entities/journalEntries/journalEntries.actions';
import * as paymentActions from '@app/store/entities/paymentInstance/paymentInstance.actions';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { BookingInformationComponent } from './booking-information/booking-information.component';
import { MonthTabsComponent } from './month-tabs/month-tabs.component';
import { PositionFormComponent } from './position-form/position-form.component';

@UntilDestroy()
@Component({
  selector: 'do-edit-booking-dialog',
  templateUrl: './edit-booking-dialog.component.html',
  styleUrls: ['./edit-booking-dialog.component.scss'],
})
export class EditBookingDialogComponent implements OnInit {
  public partner: Partner;

  public isSidesDifference: boolean;

  public isPositionsFormStateValid: boolean;

  public isEditJornalEntries: boolean;

  public accounts: Account[];

  public selectedDate: string;

  public sourceTypes = JournalEntrySourceType;

  public isLoadingJournalEntries$: Observable<boolean>;

  public isLoadingPayments: Observable<boolean>;

  private deletedJournalEntries: JournalEntry[] = [];

  public costCenters: CostCenter[];

  public costCenters1: CostCenter[];

  public costCenters2: CostCenter[];

  @ViewChild(MonthTabsComponent) public monthTabsComponent: MonthTabsComponent;

  @ViewChild(PositionFormComponent) public positionFormComponent: PositionFormComponent;

  @ViewChild(BookingInformationComponent) public bookingInformationComponent: BookingInformationComponent;

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public next = new EventEmitter<{ id: number; isNext: boolean; journalEntry: JournalEntry }>();

  @Output() public prev = new EventEmitter<{ id: number; isNext: boolean; index: number }>();

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public editBookingDialogData: EditBookingDialogData,
    private utilsService: UtilsService,
    private partnerService: PartnerService,
    private bookingAccountService: BookingAccountService,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private dialogRef: MatDialogRef<EditBookingDialogComponent>,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceApiService: PaymentInstanceApiService,
    private informationUnitsApiService: InformationUnitsApiService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    private store: Store<State>,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.selectedDate = this.editBookingDialogData?.journalEntry?.[this.editBookingDialogData?.dateType];
    this.actions$
      .pipe(ofType(journalEntryActions.UpdateJournalEntriesSuccess))
      .subscribe(({ journalEntries }) => {
        this.selectedDate = journalEntries[0]?.[this.editBookingDialogData?.dateType];
      });
    this.actions$
      .pipe(ofType(paymentActions.UpdateScheduledPaymentInstanceSuccess))
      .subscribe(({ paymentInstances }) => {
        this.selectedDate = paymentInstances[0].journalEntries[0]?.[this.editBookingDialogData?.dateType];
      });
    if (this.editBookingDialogData.journalEntry?.paymentInstance?.documentId) {
      this.loadPaymentInstances();
      this.infoUnitFacadeService.loadInfoUnitById(
        this.editBookingDialogData.journalEntry?.paymentInstance.documentId,
      );

      this.paymentInstanceFacadeService
        .getAllPaymentInstances()
        .pipe(untilDestroyed(this))
        .subscribe((paymentInstances) => {
          this.editBookingDialogData = {
            ...this.editBookingDialogData,
            paymentInstances: [...this.filterPaymentInstancesByDateType(paymentInstances)],
          };
        });

      this.infoUnitFacadeService
        .getSelectedInfoUnit()
        .pipe(skip(1), untilDestroyed(this))
        .subscribe((informationUnit) => {
          this.editBookingDialogData = {
            ...this.editBookingDialogData,
            informationUnit: this.editBookingDialogData.journalEntry?.paymentInstance.documentId
              ? { ...informationUnit }
              : {},
          };
          this.partner = this.getPartner(informationUnit?.partnerId);
        });
    }

    // Listen to cost centers from the store. the cost centers depend on the refObjectId
    this.store
      .select(getCostCentersAll)
      .pipe(untilDestroyed(this))
      .subscribe((costCenters) => {
        this.costCenters = costCenters;
        this.costCenters1 = costCenters.filter((item) => item.isCostCenter1);
        this.costCenters2 = costCenters.filter((item) => !item.isCostCenter1);
      });

    const { refObjectId } = this.editBookingDialogData;
    this.getBookingAccounts(refObjectId);
    this.isEditJornalEntries = false;
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
    this.isLoadingPayments = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.journalEntryFacadeService
      .getJournalEntryById(this.editBookingDialogData.journalEntry.id)
      .subscribe((journalEntry) => {
        if (journalEntry) {
          this.editBookingDialogData.journalEntry = journalEntry;
        }
      });

    this.loadCostCenters(refObjectId);
  }

  /**
   * Load cost centers from the store
   */
  private loadCostCenters(refObjectId: number): void {
    this.store.dispatch(
      EntityActions.CostCentersActions.CostCentersLoad({
        refObjectId,
      }),
    );
  }

  loadPaymentInstances() {
    this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(
      this.editBookingDialogData?.journalEntry?.paymentInstance?.documentId || null,
      [
        PaymentInstanceStatusString.PAYMENT_APPROVED,
        PaymentInstanceStatusString.IN_PAYMENT,
        PaymentInstanceStatusString.PAYMENT_FAILED,
        PaymentInstanceStatusString.PAID,
        PaymentInstanceStatusString.PARTIALLY_MATCHED,
        PaymentInstanceStatusString.MATCHED,
      ],
    );
  }

  private filterPaymentInstancesByDateType(paymentInstances): PaymentInstance[] {
    return paymentInstances
      ?.map((paymentInstance) => ({
        ...paymentInstance,
        journalEntries: paymentInstance.journalEntries?.filter(
          (journalEntry) => journalEntry?.[this.editBookingDialogData.dateType],
        ),
      }))
      ?.filter((paymentInstance) => paymentInstance?.journalEntries?.length);
  }

  public editJornalEntries(): void {
    this.deletedJournalEntries = [];
    this.isEditJornalEntries = !this.isEditJornalEntries;
  }

  public onSave(): void {
    const { informationUnit, journalEntry, paymentInstances } = this.editBookingDialogData;
    if (this.isEditJornalEntries) {
      this.handlePositions();
      this.isEditJornalEntries = false;
    } else {
      this.updateInformationUnit(informationUnit);
      this.updateJournalEntriesCurrency(journalEntry, informationUnit, paymentInstances);
      this.bookingInformationComponent.isEditBookingInformation = false;
      this.bookingInformationComponent?.form?.markAsPristine();
    }
  }

  public dismissChanges(): void {
    if (this.positionFormComponent?.form?.dirty || this.bookingInformationComponent.form?.dirty) {
      this.confirmDialogService
        .open('views.dialogues.confirmUnsavedPaymentAccountsChange')
        .subscribe((confirm) => {
          if (confirm) {
            this.isEditJornalEntries = false;
            this.bookingInformationComponent.isEditBookingInformation = false;
          }
        });
    } else {
      this.isEditJornalEntries = false;
      this.bookingInformationComponent.isEditBookingInformation = false;
    }
  }

  public createEditJournalEntries(formValue: JournalEntry[]): void {
    const paymentInstances = formValue.filter((value) => value.sourceType === this.sourceTypes.UPV);
    const journalEntries = formValue.filter((value) => value.sourceType === this.sourceTypes.MANUAL_BOOKING);
    if (formValue?.length === 0) {
      if (this.editBookingDialogData.paymentInstances.length === 1) {
        this.confirmDialogService
          .open(
            'views.bookingReview.redirectToUPVHeader',
            undefined,
            undefined,
            'dialog-danger',
            'views.bookingReview.redirectToUPVText',
          )
          .subscribe((confirm) => {
            if (confirm) {
              this.deleteLastPIs(true);
            } else {
              this.dialogRef.close();
            }
          });
      } else {
        this.deleteLastPIs();
      }
    }
    if (paymentInstances.length) {
      this.handlePaymentInstances(paymentInstances);
    } else if (journalEntries.length) {
      this.handlejournalEntries(journalEntries);
    }
  }

  deleteLastPIs(redirectToUPV = false) {
    const { informationUnit } = this.editBookingDialogData;
    const obs = this.deletedJournalEntries.map((entry) => {
      return this.paymentInstanceApiService.deletePaymentInstanceJournalEntry(
        entry.paymentInstanceId,
        entry.id,
      );
    });
    forkJoin(obs).subscribe(() => {
      if (redirectToUPV) {
        this.informationUnitsApiService
          .updateInfoUnit({
            id: informationUnit.id,
            status: InfoUnitStatusString.ASCERTAINED,
          })
          .subscribe(() => {
            this.dialogRef.close();
            this.infoUnitFacadeService.navigateToUPVPageWithIntoUnitId(
              InfoUnitStatusString.UPLOADED,
              InfoUnitStatusString.SERVICE_VALIDATED,
              informationUnit.id,
              10,
              3,
            );
          });
      } else {
        this.loadPaymentInstances();
        this.store.dispatch(
          EntityActions.JournalEntriesActions.DeleteJournalEntriesSuccess({
            entryIds: this.deletedJournalEntries.map((x) => x.id),
          }),
        );
      }
    });
  }

  public deletePymentInstanceOrJournalEntry(journalEntry: JournalEntry): void {
    if (journalEntry.sourceType === this.sourceTypes.UPV) {
      this.deletedJournalEntries.push(journalEntry);
    } else {
      this.deleteJournalEntry(journalEntry.id);
      this.dialogRef.close();
    }
  }

  public deletePymentInstance(paymentInstanceId: number): void {
    const { informationUnit } = this.editBookingDialogData;
    this.paymentInstanceFacadeService.deletePaymentInstanceById(
      [paymentInstanceId],
      informationUnit.id,
      this.editBookingDialogData?.paymentInstances?.length === 1,
    );
  }

  public deleteJournalEntry(entryId): void {
    this.journalEntryFacadeService.deleteJournalEntries([entryId], true);
  }

  public onReview(journalEntries: JournalEntry[]) {
    this.review.emit(journalEntries);
    if (journalEntries?.[0]?.paymentInstanceId) {
      this.loadPaymentInstances();
    }
  }

  public onNext(id: number): void {
    this.next.emit({ id, isNext: true, journalEntry: this.editBookingDialogData.journalEntry });
  }

  public onPrev(id: number): void {
    this.prev.emit({ id, isNext: false, index: this.editBookingDialogData.index });
  }

  public selectScheduledDateTab({ date }): void {
    this.selectedDate = date;
  }

  private async getBookingAccounts(refObjectId: number): Promise<void> {
    this.bookingAccountService.getAccountsForUnit(refObjectId).subscribe((accounts: Account[]) => {
      this.accounts = accounts;
    });
  }

  private getPartner(partnerId: number): Partner {
    return this.partnerService.getPartnerByID(partnerId);
  }

  private handlePositions(): void {
    if (this.positionFormComponent?.form) {
      this.positionFormComponent.onFormSubmit();
    }
  }

  private handlePaymentInstances(journalEntries: JournalEntry[]): void {
    const isbookingsReview = true;
    const { informationUnit } = this.editBookingDialogData;
    this.infoUnitService.handleJournalEntries(
      informationUnit,
      { value: journalEntries, isFormChanged: true },
      this.partner,
      informationUnit?.status,
      isbookingsReview,
      this.deletedJournalEntries,
    );
  }

  private handlejournalEntries(journalEntries: JournalEntry[]): void {
    const { informationUnit } = this.editBookingDialogData;
    const journalEntriesToCreate = journalEntries.filter((entry) => !entry.id);
    const journalEntriesToUpdate = journalEntries.filter((entry) => !!entry.id);
    if (journalEntriesToUpdate.length) {
      this.journalEntryFacadeService.updateJournalEntries(journalEntriesToUpdate);
      this.editBookingDialogData = {
        ...this.editBookingDialogData,
        journalEntry: journalEntriesToUpdate[0],
      };
    } else if (journalEntriesToCreate.length) {
      this.journalEntryFacadeService.createJournalEntriesByInfoUnitId(
        journalEntriesToCreate,
        informationUnit?.id,
      );
    }
  }

  private updateInformationUnit(informationUnit: InformationUnit): void {
    if (informationUnit && this.bookingInformationComponent?.form?.valid) {
      const { documentDate, invoiceNumber } = this.bookingInformationComponent.form.value;
      const updatedinformationUnit = {
        ...informationUnit,
        invoiceNumber,
        accounting: {
          ...informationUnit.accounting,
          documentDate: this.utilsService.ensureDateIsInString(documentDate),
        },
      };
      this.infoUnitService.save(updatedinformationUnit, true);
    }
  }

  private updateJournalEntriesCurrency(
    journalEntry: JournalEntry,
    informationUnit: InformationUnit,
    paymentInstances: PaymentInstance[],
  ): void {
    const { currency } = this.bookingInformationComponent.form.value;
    const updatedJournalEntry = { ...journalEntry, currency };
    if (informationUnit) {
      const journalEntries = paymentInstances.reduce((acc, val) => [...acc, ...val.journalEntries], []);
      const updatedJournalEntries = journalEntries.map((val) => ({ ...val, currency }));
      this.handlePaymentInstances(updatedJournalEntries);
    } else {
      this.journalEntryFacadeService.updateJournalEntries([updatedJournalEntry]);
    }
  }
}
