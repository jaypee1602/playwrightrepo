import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {Partner, PartnerObj, PartnerType} from '@app/core/models';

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
      this.setPartner(partner);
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
      preferredIban: [null],  // added custom control to handle preferred IBAN value
      bankConnections: this.fb.array([
        this.bankConnectionFormItem
      ])
    });
  }

  ngOnInit() {
  }

  get formBankConnections() {
    return this.formGroup.get('bankConnections') as FormArray;
  }

  get formPreferredIban() {
    return this.formGroup.get('preferredIban') as FormControl;
  }

  get bankConnectionFormItem() {
    return this.fb.group({
      iban: [null],
    });
  }

  setPartner(partner) {
    this.formGroup.patchValue({
      ...partner,
      address: partner.address || {}
    });
    this.setConnections(partner);
  }

  setConnections(partner) {
    if (!(partner && partner.bankConnections.length && this.formBankConnections)) {
      return;
    }
    this.formBankConnections.controls = [];
    partner.bankConnections.forEach((item, index) => {
      this.formBankConnections.push(this.bankConnectionFormItem);
      this.formBankConnections.at(index).patchValue({
        iban: item.iban
      });
    });
    const preferred = partner.bankConnections.find(item => item.preferred);
    if (preferred) {
      const preferredIban = preferred.iban;
      this.formGroup.patchValue({preferredIban});
    }
  }

  upsertPartner() {
    const partner = this.formGroup.value;
    if (this.formBankConnections) {
      // filter duplicates and items without IBAN
      const filteredConnections = this.formBankConnections.value.filter((obj, pos, arr) => {
        return obj.iban && arr.map(mapObj => mapObj.iban).indexOf(obj.iban) === pos;
      });

      // Set preferred value
      partner.bankConnections = filteredConnections;
      const preferredIban = this.formPreferredIban.value;
      if (preferredIban) {
        partner.bankConnections = filteredConnections.map(item => {
          if (item.iban === preferredIban) {
            item.preferred = true;
          }
          return item;
        });
      }
    }
    this.onUpsertPartner.emit({partner, partnerType: this.partnerType});
    this.resetForm();
  }

  resetForm() {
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

  onTypeChange(type: PartnerType) {
    this.partnerType = type;
  }

}
