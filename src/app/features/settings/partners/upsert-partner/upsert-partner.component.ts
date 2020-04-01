import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Partner, PartnerType, PartnerObj} from '@app/core/models';

@Component({
  selector: 'do-upsert-partner',
  templateUrl: './upsert-partner.component.html',
  styleUrls: ['./upsert-partner.component.scss']
})

export class UpsertPartnerComponent implements OnInit {

  formGroup: FormGroup;
  isNameExist = false;
  partnerType: PartnerType;
  selectedPartnerType: PartnerType = PartnerType.creditors;
  isDisabled: boolean;

  @Input() set partner(partner: Partner) {
    this.formGroup.reset();
    if (partner) {
      this.partnerType = (partner as any).isCreditor ? PartnerType.creditors : PartnerType.debtors;
      this.isDisabled = true;
      this.formGroup.patchValue({
        ...partner,
        address: partner.address || {}
      });
    } else {
      this.partnerType = this.selectedPartnerType;
      this.isDisabled = false;
    }
  }

  @Output() onUpsertPartner = new EventEmitter<PartnerObj>();
  @Output() onResetForm = new EventEmitter<Partner>();

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [null],
      name: [null, Validators.required],
      companyName: [null],
      vatId: [null],
      taxId: [null],
      address: this.fb.group({
        addressLine1: [null],
        addressLine2: [null],
        city: [null],
        zip: [null],
        county: [null],
        country: [null]
      }),
    });
  }

  ngOnInit() {
  }

  upsertPartner() {
    this.onUpsertPartner.emit({partner: this.formGroup.value, partnerType: this.partnerType});
    this.resetForm();
  }

  resetForm() {
    this.formGroup.reset();
    this.onResetForm.emit();
  }

  isPartnerNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }

  onTypeChange(type: PartnerType) {
    this.partnerType = type;
  }

}
