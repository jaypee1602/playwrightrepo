import { Component, Input, OnInit } from '@angular/core';
import { MessageTypes } from '@app/shared/components/messages/messags.enum';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PartnerIbanModalComponent } from '@app/features/bank-accounting/pay-info-unit/partner-iban-modal/partner-iban-modal.component';
import { Partner } from '@app/shared/models';
import { Actions, ofType } from '@ngrx/effects';
import { PartnersActions } from '@app/store/entities/partners';
import { PartnerService } from '@app/shared/services/local';

@Component({
  selector: 'do-partner-card',
  templateUrl: './partner-card.component.html',
  styleUrls: ['./partner-card.component.scss'],
})
export class PartnerCardComponent implements OnInit {
  messageType = MessageTypes.Warning;

  private dialogRef: MatDialogRef<PartnerIbanModalComponent>;

  @Input() partner: Partner;

  constructor(
    private dialog: MatDialog,
    private actions$: Actions,
    private partnerService: PartnerService,
  ) {}

  ngOnInit(): void {
    this.actions$.pipe(ofType(PartnersActions.UpsertPartnerSuccess)).subscribe(() => {
      this.dialogRef.close();
    });
  }

  openDialog() {
    this.dialogRef = this.dialog.open(PartnerIbanModalComponent, {
      width: '500px',
      panelClass: 'dialog-centered',
      data: {
        selectedPartner: this.partnerService.getPartnerByID(this.partner.id),
      },
    });
  }

  getPreferredIban(partner: Partner) {
    return this.partnerService.getPreferredIban(partner.id);
  }

  getSelectedPartner(partner: Partner) {
    return this.partnerService.getPartnerByID(partner.id);
  }
}
