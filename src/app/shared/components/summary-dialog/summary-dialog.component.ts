import { AfterViewInit, Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import {
  Account,
  CostCenter,
  InformationUnit,
  JournalEntry,
  Partner,
  PaymentAccountType,
  PaymentInstance,
  PaymentInstanceTypes,
  ScheduledPayment,
} from '@app/shared/models';
import { AccountService, FormService, InfoUnitService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { ExtendBookingsComponent } from '../extend-bookings/extend-bookings.component';
import { DocumentGraphqlService } from '@app/shared/services/graphql';
import { EN16931Invoice } from '@app/shared/grapql/graphql-types';

declare interface DialogData {
  infoUnit: InformationUnit;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  partner: Partner;
  regularJournalEntries$: Observable<JournalEntry[]>;
  sheduledJournalEntries$: Observable<ScheduledPayment[]>;
  paymentsForApproveAndValidate$: Observable<PaymentInstance[]>;
  accounts$: Observable<Account[]>;
  isRefObjectTypePerson: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-summary-dialog',
  templateUrl: './summary-dialog.component.html',
  styleUrls: ['./summary-dialog.component.scss'],
})
export class SummaryDialogComponent implements AfterViewInit {
  infoUnit: InformationUnit;

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  partner: Partner;

  journalEntries = [];

  isRefObjectTypePerson: boolean;

  isReverseChargeTaxGroupType: boolean;

  previewFileUrl: string;

  isImportantDocument: boolean;

  isContract: boolean;

  fileXML: EN16931Invoice;

  isContentTypeXML: boolean;

  // flag to fix problem when expansion panels are all temporarily expanded, even though the "expanded"
  // attribute is set to false.
  disableAnimation = true;

  mappedScheduledPayments: ScheduledPayment[] = [];

  paymentsForApproveAndValidate: PaymentInstance[];

  paymentAccountType = PaymentAccountType;

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: DialogData,
    private formService: FormService,
    private accountService: AccountService,
    private infoUnitService: InfoUnitService,
    private dialog: MatDialog,
    private documentGraphqlService: DocumentGraphqlService,
  ) {
    this.infoUnit = dialogData.infoUnit;
    this.costCenters1$ = dialogData.costCenters1$;
    this.costCenters2$ = dialogData.costCenters2$;
    this.partner = dialogData.partner;
    this.isRefObjectTypePerson = dialogData.isRefObjectTypePerson;
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(this.infoUnit?.category);
    this.isContract = this.infoUnitService.isCategoryContract(this.infoUnit?.category);

    if (dialogData?.regularJournalEntries$) {
      dialogData.regularJournalEntries$.pipe(untilDestroyed(this)).subscribe((journalEntries) => {
        if (journalEntries?.length) {
          this.journalEntries = journalEntries.map((item) => this.formService.setJournalEntry(item));
          this.isReverseChargeTaxGroupType = this.accountService.isIdOfReverseChargeTaxAccountGroup(
            this.journalEntries[0]?.taxBookingAccountId,
          );
        }
      });
    } else {
      this.journalEntries = [];
    }

    if (dialogData?.sheduledJournalEntries$) {
      dialogData.sheduledJournalEntries$
        .pipe(untilDestroyed(this))
        .subscribe((journalEntries: ScheduledPayment[]) => {
          this.mappedScheduledPayments = journalEntries.map((item) => {
            return {
              ...item,
              $amount: (item.journalEntries as JournalEntry[]).reduce((acc, entry) => {
                const current = entry.debitPositions.reduce((accum, { amount }) => accum + amount, 0);
                return current + acc;
              }, 0),
              journalEntries: (item.journalEntries as JournalEntry[]).map((entry: JournalEntry) =>
                this.formService.setJournalEntry(entry),
              ),
            };
          });
        });

      if (dialogData?.paymentsForApproveAndValidate$) {
        dialogData.paymentsForApproveAndValidate$
          .pipe(untilDestroyed(this))
          .subscribe((paymentInstances: PaymentInstance[]) => {
            this.paymentsForApproveAndValidate = paymentInstances;
          });
      }
    }

    if (this.infoUnit?.fileData?.id) {
      if (
        this.infoUnit?.fileData?.contentType?.includes('text/xml') ||
        this.infoUnit?.fileData?.contentType === 'application/xml'
      ) {
        this.documentGraphqlService
          .getXMLDocument(this.infoUnit?.id)
          .pipe(untilDestroyed(this))
          .subscribe({
            next: (value) => {
              this.isContentTypeXML = true;
              this.fileXML = value;
            },
            error: () => {
              this.isContentTypeXML = true;
            },
          });
      } else {
        this.infoUnitService
          .getFilePreviewUrl(this.infoUnit?.fileData?.id)
          .pipe(untilDestroyed(this))
          .subscribe((url) => {
            this.previewFileUrl = url.fileURL;
          });
      }
    }
  }

  hasPaymentsScheduled(): boolean {
    return this.paymentsForApproveAndValidate?.some(
      (payment) => payment.type === PaymentInstanceTypes.SCHEDULED,
    );
  }

  openBookingExtendDialog() {
    return this.dialog.open(ExtendBookingsComponent, {
      width: '800px',
      minHeight: '624px',
      panelClass: ['session-modal'],
      data: {
        payments: this.paymentsForApproveAndValidate?.filter(
          (payment) => payment.type === PaymentInstanceTypes.SCHEDULED,
        ),
        infoUnit: this.infoUnit,
        accounts: [],
      },
    });
  }

  ngAfterViewInit(): void {
    // timeout required to avoid the dreaded 'ExpressionChangedAfterItHasBeenCheckedError'
    setTimeout(() => {
      this.disableAnimation = false;
    });
  }
}
