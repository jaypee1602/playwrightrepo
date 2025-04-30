import { Component, Inject, ViewChild } from '@angular/core';
import { Partner } from '@app/shared/models';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PartnerService } from '@app/shared/services/local';
import { PartnerFieldsContainerComponent } from '@app/shared/components/forms/partner-fields/partner-fields.container';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-partner-iban-modal',
  templateUrl: './partner-iban-modal.component.html',
  styleUrls: ['./partner-iban-modal.component.scss'],
})
export class PartnerIbanModalComponent {
  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainerComponent;

  constructor(
    private partnerService: PartnerService,
    @Inject(MAT_DIALOG_DATA)
    public dialogData: {
      selectedPartner: Partner;
    },
  ) {}

  onUpsertPartner(): void {
    this.partnerService.upsertPartner({
      ...this.partnerFieldsContainer.value,
      type: this.dialogData.selectedPartner.type,
    });
  }

  countIbans(formGroup: FormGroup | undefined) {
    return formGroup.controls.bankConnections?.value?.length > 1;
  }
}
