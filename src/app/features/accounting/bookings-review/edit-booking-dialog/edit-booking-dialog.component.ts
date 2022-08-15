import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  Account,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  PaymentInstance,
} from '@app/core/models';
import { AccountService, InfoUnitService, PartnerService } from '@app/core/services';
import { Observable } from 'rxjs';

export interface EditBookingDialogData {
  informationUnit: InformationUnit;
  paymentInstances: PaymentInstance[];
  journalEntry: JournalEntry;
  refObjectId: number;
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

  public journalEntries: JournalEntry[];

  public sourceTypes: typeof JournalEntrySourceType;

  public isEditJornalEntries: boolean;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public editBookingDialogData: EditBookingDialogData,
    private infoUnitService: InfoUnitService,
    private accountService: AccountService,
    private partnerService: PartnerService,
  ) {}

  public ngOnInit(): void {
    const { refObjectId, informationUnit, paymentInstances, journalEntry } = this.editBookingDialogData;
    this.accounts$ = this.getBookingAccounts(refObjectId);
    this.partner = this.getPartner(informationUnit?.partnerId);
    this.filePreviewUrl = this.getFilePreviewUrl(informationUnit);
    this.journalEntries = paymentInstances.length ? this.getJournalEntries(paymentInstances) : [journalEntry];
    this.sourceTypes = JournalEntrySourceType;
  }

  public editJornalEntries(): void {
    this.isEditJornalEntries = !this.isEditJornalEntries;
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

  private getJournalEntries(paymentInstances: PaymentInstance[]): JournalEntry[] {
    return paymentInstances.reduce((acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries], []);
  }
}
