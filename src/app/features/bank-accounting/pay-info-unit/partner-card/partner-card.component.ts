import { Component, OnInit } from '@angular/core';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { UpsertCashBookDialogComponent } from '@app/features/bank-accounting/cash-books/upsert-cash-book-dialog/upsert-cash-book-dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { EditBookingDialogComponent } from '@app/features/accounting/bookings-review/edit-booking-dialog/edit-booking-dialog.component';
import { PartnerIbanModalComponent } from '@app/features/bank-accounting/pay-info-unit/partner-iban-modal/partner-iban-modal.component';

@Component({
  selector: 'do-partner-card',
  templateUrl: './partner-card.component.html',
  styleUrls: ['./partner-card.component.scss'],
})
export class PartnerCardComponent implements OnInit {
  IBAN = 'DE12345678901234567890';

  messageType = MessageTypes.Warning;

  protected readonly undefined = undefined;

  private dialogRef: MatDialogRef<PartnerIbanModalComponent>;

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {
    this.openDialog();
  }

  openDialog() {
    this.dialogRef = this.dialog.open(PartnerIbanModalComponent, {
      width: '500px',
      panelClass: 'dialog-centered',
      data: [],
    });
  }
}
