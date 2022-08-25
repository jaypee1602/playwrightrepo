import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';

import {
  Account,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
} from '@app/core/models';

import { AccountService, InfoUnitService, PartnerService } from '@app/core/services';
import { JournalEntryFacadeService } from '@app/shared/services/journal-entry/journal-entry-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
// eslint-disable-next-line import/no-cycle
import { PositionFormComponent } from './position-form/position-form.component';

export interface EditBookingDialogData {
  informationUnit: InformationUnit;
  paymentInstances: PaymentInstance[];
  journalEntry: JournalEntry;
  refObjectId: number;
  date?: string;
}

@Component({
  selector: 'do-edit-booking-dialog',
  templateUrl: './edit-booking-dialog.component.html',
  styleUrls: ['./edit-booking-dialog.component.scss'],
})
export class EditBookingDialogComponent implements OnInit {
  public filePreviewUrl: string;

  public accounts$: Observable<Account[]>;

  public partner: Partner;

  public sourceTypes: typeof JournalEntrySourceType;

  public isEditJornalEntries: boolean;

  public preliminaryVatReturnDate: string;

  @ViewChild(PositionFormComponent) public positionFormComponent: PositionFormComponent;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public editBookingDialogData: EditBookingDialogData,
    private accountService: AccountService,
    private partnerService: PartnerService,
    private infoUnitService: InfoUnitService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    const { refObjectId, informationUnit, date } = this.editBookingDialogData;
    this.preliminaryVatReturnDate = date;
    this.accounts$ = this.getBookingAccounts(refObjectId);
    this.partner = this.getPartner(informationUnit?.partnerId);
    this.filePreviewUrl = this.getFilePreviewUrl(informationUnit);
    this.sourceTypes = JournalEntrySourceType;
  }

  public editJornalEntries(): void {
    this.isEditJornalEntries = !this.isEditJornalEntries;
  }

  public onSave(): void {
    this.positionFormComponent.onFormSubmit();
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
      this.deletePymentInstanceJournalEntry(journalEntry.id);
    } else {
      this.deleteJournalEntry(journalEntry.id);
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

  public deleteJournalEntry(entryId): void {
    this.journalEntryFacadeService.deleteJournalEntries([entryId], true);
  }

  private getBookingAccounts(refObjectId: number): Observable<Account[]> {
    return this.accountService.getBookingAccounts(refObjectId);
  }

  private getPartner(partnerId: number): Partner {
    return this.partnerService.getPartnerByID(partnerId);
  }

  private getFilePreviewUrl(informationUnit: InformationUnit): string {
    return this.infoUnitService.getFileDataStreamUrl(informationUnit?.fileData?.id);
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
        informationUnit.id,
      );
    }
  }
}
