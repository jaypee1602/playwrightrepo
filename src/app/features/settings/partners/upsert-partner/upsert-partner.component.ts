import { PartnerFieldsContainer } from '@app/components/forms/partner-fields/partner-fields.container';
import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Partner, PartnerType } from '@app/core/models';

@Component({
  selector: 'do-upsert-partner',
  templateUrl: './upsert-partner.component.html',
})
export class UpsertPartnerComponent {
  isNameExist = false;

  partnerType = PartnerType;

  selectedPartnerType: PartnerType = PartnerType.creditor;

  isRadioDisabled: boolean;

  private localPartner: Partner;

  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainer;

  @Input() set partner(partner: Partner) {
    this.localPartner = partner;
    if (partner) {
      this.selectedPartnerType = partner.type;
      this.isRadioDisabled = true;
    } else {
      this.isRadioDisabled = false;
    }
  }

  get partner(): Partner {
    return this.localPartner;
  }

  @Output() upsertPartner = new EventEmitter<Partner>();

  @Output() resetForm = new EventEmitter<void>();

  onUpsertPartner() {
    const type = this.selectedPartnerType;
    this.upsertPartner.emit({ ...this.partnerFieldsContainer.value, type });
    this.reset();
  }

  private reset() {
    this.selectedPartnerType = PartnerType.creditor;
    this.partnerFieldsContainer.reset();
    this.resetForm.emit();
  }

  isPartnerNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }
}
