import {Component, OnInit, Input} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService} from '@app/core/services';

@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss']
})
export class InfoUnitFormComponent implements OnInit {
  private _infoUnit: InformationUnit;
  formGroup: FormGroup;
  formGroup100: FormGroup;
  formGroup150: FormGroup;
  cost1 = null;
  cost2 = null;

  @Input()
  set informationUnit(infoUnit: InformationUnit) {

    if (infoUnit) {
      this.createInitialForm();
      this._infoUnit = infoUnit;
      this.updateForm(infoUnit);
    }
  }

  constructor(
    private fb: FormBuilder,
    private infoUnitService: InfoUnitService
  ) {
  }

  ngOnInit() {
  }

  onChangeCost1(cost) {
    this.cost1 = cost;
  }

  onChangeCost2(cost) {
    this.cost2 = cost;
  }
  //
  // onSelectCategory(category) {
  //   console.log('category', category);
  //   this.createInitialForm();
  //   this.updateForm({...this._infoUnit, category: category.id});
  // }
  //
  // onSelectSubCategory(subCategory) {
  //   console.log('subCategory', subCategory);
  // }

  createInitialForm() {
    this.formGroup100 = this.fb.group({
      category: [''],
      refObjectId: ['', Validators.required]
    });

    this.formGroup150 = this.fb.group({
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

    this.formGroup = this.fb.group({
      id: [''],
      category: [''],
      refObjectId: ['', Validators.required],
      partner: this.fb.group({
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
      }),
      accounting: this.fb.group({
        id: [''],
        partnerAccountingNumber: ['', Validators.required],
        serviceType: ['', Validators.required],
        serviceDate: [''],
        documentDate: ['', Validators.required],
        accountingRecords: this.fb.array([])
      })
    });
  }

  updateForm(infoUnit) {
    if (infoUnit.category) {
      const [category, subcategory] = infoUnit.category.split('/');
      switch (category) {
        case 'Eingangsrechnung':
        case 'Ausgangsrechnung':
          this.formGroup.addControl('rechnungsnummer', new FormControl(''));
          break;
        case 'Versicherungen':
          this.formGroup.addControl('versicherungsnummer', new FormControl(''));
          this.formGroup.addControl('kvsteueraufteilung', new FormControl(''));
          break;
        case 'Vertraege':
          this.formGroup.addControl('vertragsnummer', new FormControl(''));
          this.formGroup.addControl('vertragsgegenstand', new FormControl(''));
          if (subcategory === 'Darlehensvertrag') {
            (<FormGroup> this.formGroup.controls.accounting).addControl(
              'zinstyp',
              new FormControl('', Validators.required)
            );
            // TODO: Dieses Feld wird abhängig von der Auswahl in zinstyp angezeigt.
            // Deshalb muss required umgangen werden bzw. gesetzt werden wenn aktiv
            (<FormGroup> this.formGroup.controls.accounting).addControl(
              'fixerZins',
              new FormControl('', Validators.required)
            );
            (<FormGroup> this.formGroup.controls.accounting).addControl(
              'darlehenshoehe',
              new FormControl('', Validators.required)
            );
          }
          if (subcategory === 'Leasingsvertrag') {
            (<FormGroup> this.formGroup.controls.accounting).addControl(
              'leasingart',
              new FormControl('', Validators.required)
            );
            (<FormGroup> this.formGroup.controls.accounting).addControl(
              'kaufoption',
              new FormControl('', Validators.required)
            );
          }
          break;
      }
    }

    this.formGroup.patchValue(infoUnit);
  }

  addNewPartner() {
    this.formGroup150.reset();
    // this.formGroup.controls.partner.setValue('id', '');
  }

  getValue(path) {
    return this.formGroup.get(path).value || '';
  }

  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  getFormValues() {
    return this.formGroup.value;
  }

  resetForm() {
    if (this.formGroup) {
      this.formGroup.reset();
      this.formGroup.clearValidators();
    }
  }

  setPartner(partner) {
    this.formGroup150.patchValue(partner);
  }

  proceed(status) {
    this.infoUnitService.proceed(this.getFormValues(), status).subscribe();
  }

  // catSelected(category) {
  //   console.log('category', category);
  //   this.createInitialForm();
  //   this.updateForm({ ...this._infoUnit,  category: category.id });
  // }

  submitForm() {
    // if (this.formGroup.invalid) {
    //   return;
    // }

    console.log('this.formGroup.value', this.formGroup.value);
    // Object.assign(this._infoUnit, this.formGroup.value);
  }
}
