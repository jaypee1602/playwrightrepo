import { Component, EventEmitter, Inject, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';

import {
  Account,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
} from '@app/core/models';

import { AccountService, InfoUnitService, PartnerService, UtilsService } from '@app/core/services';
import { JournalEntryFacadeService } from '@app/shared/services/journal-entry/journal-entry-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
// eslint-disable-next-line import/no-cycle
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { UntilDestroy } from '@ngneat/until-destroy';
// eslint-disable-next-line import/no-cycle
import { PositionFormComponent } from './position-form/position-form.component';
// eslint-disable-next-line import/no-cycle
import { BookingInformationComponent } from './booking-information/booking-information.component';
// eslint-disable-next-line import/no-cycle
import { MonthTabsComponent } from './month-tabs/month-tabs.component';

interface EditBookingInformationUnit extends InformationUnit {
  journalEntries?: JournalEntry[];
}
export interface EditBookingDialogData {
  dateType: string;
  refObjectId: number;
  journalEntry: JournalEntry;
  disableNextNavigation?: boolean;
  disablePrevNavigation?: boolean;
  paymentInstances: PaymentInstance[];
  informationUnit: EditBookingInformationUnit;
}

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

  public accounts$: Observable<Account[]>;

  public selectedScheduledDateTab: number;

  public sourceTypes: typeof JournalEntrySourceType;

  public isLoadingJournalEntries$: Observable<boolean>;

  private deletedJournalEntries: JournalEntry[] = [];

  @ViewChild(MonthTabsComponent) public monthTabsComponent: MonthTabsComponent;

  @ViewChild(PositionFormComponent) public positionFormComponent: PositionFormComponent;

  @ViewChild(BookingInformationComponent) public bookingInformationComponent: BookingInformationComponent;

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public next = new EventEmitter<{ id: number; isNext: boolean }>();

  @Output() public prev = new EventEmitter<{ id: number; isNext: boolean }>();

  @Output() public tabNavigate = new EventEmitter<{ id: number; tabSelect: boolean }>();

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public editBookingDialogData: EditBookingDialogData,
    private utilsService: UtilsService,
    private accountService: AccountService,
    private partnerService: PartnerService,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private dialogRef: MatDialogRef<EditBookingDialogComponent>,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    const { refObjectId, informationUnit } = this.editBookingDialogData;
    this.accounts$ = this.getBookingAccounts(refObjectId);
    this.partner = this.getPartner(informationUnit?.partnerId);
    this.sourceTypes = JournalEntrySourceType;
    this.isEditJornalEntries = false;
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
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
    if (paymentInstances.length) {
      this.handlePaymentInstances(paymentInstances);
    } else if (journalEntries.length) {
      this.handlejournalEntries(journalEntries);
    }
  }

  public deletePymentInstanceOrJournalEntry(journalEntry: JournalEntry): void {
    if (journalEntry.sourceType === this.sourceTypes.UPV) {
      this.deletedJournalEntries.push(journalEntry);
    } else {
      this.deleteJournalEntry(journalEntry.id);
      this.dialogRef.close();
    }
  }

  public deletePymentInstanceJournalEntry(entryId: number): void {
    const { informationUnit } = this.editBookingDialogData;
    this.paymentInstanceFacadeService.deletePymentInstanceJournalEntry(
      informationUnit?.accounting?.regularPaymentInstanceId,
      entryId,
      informationUnit.id,
    );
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
  }

  public onNext(id: number): void {
    this.next.emit({ id, isNext: true });
  }

  public onPrev(id: number): void {
    this.prev.emit({ id, isNext: false });
  }

  public selectScheduledDateTab({ tabIndex, id }): void {
    this.selectedScheduledDateTab = tabIndex;
    this.tabNavigate.emit({ id, tabSelect: true });
  }

  private getBookingAccounts(refObjectId: number): Observable<Account[]> {
    return this.accountService.getBookingAccounts(refObjectId);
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
      informationUnit.status,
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
