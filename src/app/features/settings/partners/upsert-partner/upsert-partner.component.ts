import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Partner} from '@app/core/models';

@Component({
  selector: 'do-upsert-partner',
  templateUrl: './upsert-partner.component.html',
  styleUrls: ['./upsert-partner.component.scss']
})

export class UpsertPartnerComponent implements OnInit {

  formGroup: FormGroup;
  isNameExist = false;

  @Input() set partner(partner: Partner) {
    if (!partner) {
      this.formGroup.reset();
    } else {
      this.formGroup.patchValue(partner);
    }
  }

  @Output() onUpsertPartner = new EventEmitter<Partner>();
  @Output() onResetForm = new EventEmitter<Partner>();

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      strasse: [''],
      hausnummer: [''],
      plz: [''],
      ort: [''],
      telefonnummer: [''],
      email: [''],
      website: [''],
      kontaktperson: ['']
    });
  }

  ngOnInit() {
  }

  upsertPartner() {
    this.onUpsertPartner.emit(this.formGroup.value);
  }

  resetForm() {
    this.formGroup.reset();
    this.onResetForm.emit();
  }

  isPartnerNameExist(isNameExist) {
    this.isNameExist = isNameExist;
  }

}
