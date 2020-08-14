import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormGroup} from '@angular/forms';
import {Partner, PartnerType} from '@app/core/models';
import {FormService} from '@app/core/services';

@Component({
  selector: 'do-upsert-partner',
  templateUrl: './upsert-partner.component.html'
})

export class UpsertPartnerComponent implements OnInit {

  formGroup: FormGroup;
  isNameExist = false;
  partnerType = PartnerType;
  selectedPartnerType: PartnerType = PartnerType.creditor;
  isRadioDisabled: boolean;

  @Input() set partner(partner: Partner) {
    this.formGroup.reset();
    if (partner) {
      this.selectedPartnerType = partner.type;
      this.isRadioDisabled = true;
      this.setPartner(partner);
    } else {
      this.isRadioDisabled = false;
    }
  }

  @Output() onUpsertPartner = new EventEmitter<Partner>();
  @Output() onResetForm = new EventEmitter<Partner>();

  constructor(
    private fb: FormBuilder,
    private formService: FormService
  ) {
    this.formGroup = this.formService.getBlankPartnerForm();
  }

  ngOnInit() {
  }

  get formBankConnections() {
    return this.formGroup.get('bankConnections') as FormArray;
  }

  setPartner(partner) {
    this.formGroup.patchValue({
      ...partner,
      address: partner.address || {}
    });
    this.formService.setPartnerBankConnections(partner, this.formGroup);
  }

  upsertPartner() {
    const partner = this.formService.getPartnerBankConnections(this.formGroup);
    const type = this.selectedPartnerType;
    this.onUpsertPartner.emit({...partner, type});
    this.resetForm();
  }

  resetForm() {
    this.selectedPartnerType = PartnerType.creditor;
    this.clearFormArray(this.formBankConnections);
    this.formGroup.reset();
    this.onResetForm.emit();
  }

  clearFormArray(formArray: FormArray) {
    if (!formArray) {
      return;
    }
    while (formArray.length !== 1) {
      formArray.removeAt(0);
    }
  }

  isPartnerNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }

}
