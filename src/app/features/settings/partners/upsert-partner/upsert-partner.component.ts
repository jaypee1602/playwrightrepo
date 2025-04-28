import { PartnerFieldsContainerComponent } from '@app/shared/components/forms/partner-fields/partner-fields.container';
import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Partner, PartnerType } from '@app/shared/models';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-upsert-partner',
  templateUrl: './upsert-partner.component.html',
})
export class UpsertPartnerComponent {
  isNameExist = false;

  partnerType = PartnerType;

  selectedPartnerType: PartnerType.creditor | PartnerType.debtor = PartnerType.creditor;

  isRadioDisabled: boolean;

  private localPartner: Partner;

  @ViewChild('partnerFieldsContainer') partnerFieldsContainer: PartnerFieldsContainerComponent;

  @Input() set partner(partner: Partner) {
    this.localPartner = {
      ...partner,
      preferredBookingAccountId: partner?.preferredBookingAccountId?.toString(),
    };
    this.isRadioDisabled = !!partner;
    if (partner) {
      this.selectedPartnerType = partner.type;
    }
  }

  get partner(): Partner {
    return this.localPartner;
  }

  @Output() upsertPartner = new EventEmitter<Partial<Partner>>();

  @Output() resetForm = new EventEmitter<void>();

  onUpsertPartner(): void {
    const type = this.selectedPartnerType;
    this.upsertPartner.emit({ ...this.partnerFieldsContainer.value, type });
    this.reset();
  }

  reset(): void {
    this.selectedPartnerType = PartnerType.creditor;
    this.partnerFieldsContainer.reset();
    this.resetForm.emit();
  }

  isPartnerNameExist(isNameExist: boolean): void {
    this.isNameExist = isNameExist;
  }

  countIbans(formGroup: FormGroup | undefined) {
    return formGroup.controls.bankConnections?.value?.length > 1;
  }
}
