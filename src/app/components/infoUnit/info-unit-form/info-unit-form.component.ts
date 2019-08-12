import {Component, OnInit, Input} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import {InformationUnit} from '@app/core/models';

@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss']
})
export class InfoUnitFormComponent implements OnInit {
  private _infoUnit: InformationUnit;
  formGroup: FormGroup;
  positions = [ {} ];
  taxRates = [
    { rate: 20, label: '20%'},
    { rate: 5, label: '5%'}
   ];

  cost1: any;
  cost2: any;
  paid = false;

  @Input()
  set informationUnit(infoUnit: InformationUnit) {
    this.createInitialForm();
    if (infoUnit) {
      this._infoUnit = infoUnit;
      this.updateForm(infoUnit);
    }
  }

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  removePosition(index) {
    this.positions.splice(index, 1);
  }

  addPosition() {
    this.positions.push({});
  }

  onSelectCost1(cost) {
    if (this.positions.length > 1) {
      return;
    }
    this.cost1 = cost;
  }

  onSelectCost2(cost) {
    if (this.positions.length > 1) {
      return;
    }
    this.cost2 = cost;
  }

  onSelectCategory(category) {
    console.log('category', category);
    this.createInitialForm();
    this.updateForm({ ...this._infoUnit,  category: category.id });
  }

  onSelectSubCategory(subCategory) {
    console.log('subCategory', subCategory);
  }

  createInitialForm() {
    this.formGroup = this.fb.group({
      id: [''],
      category: [''],
      refObjectId: [''],
      comment: [''],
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
    if (!infoUnit.category) {
      return;
    }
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

    this.formGroup.patchValue(infoUnit);
  }

  getValue(path) {
    return this.formGroup.controls[path].value || '';
  }

  setValue(key, value) {
    this.formGroup.patchValue({ [key]: value });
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
