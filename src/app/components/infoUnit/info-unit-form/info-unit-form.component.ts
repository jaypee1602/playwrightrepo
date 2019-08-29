import {Component, OnInit, Input, Output, EventEmitter} from '@angular/core';
import {FormGroup, FormBuilder, FormControl, Validators, FormArray} from '@angular/forms';
import {InformationUnit} from '@app/core/models';
import {InfoUnitService} from '@app/core/services';

@Component({
  selector: 'do-info-unit-form',
  templateUrl: './info-unit-form.component.html',
  styleUrls: ['./info-unit-form.component.scss']
})
export class InfoUnitFormComponent implements OnInit {

  _infoUnit: InformationUnit;
  formGroup: FormGroup;
  formGroup100: FormGroup;
  formGroup150: FormGroup;
  formGroup200: FormGroup;
  cost1 = null;
  cost2 = null;

  partnerPanelState = false;
  preRegistrationPanelState = false;
  detailsRegistrationPanelState = false;

  @Input()
  set informationUnit(infoUnit: InformationUnit) {
    if (infoUnit) {
      this.createInitialForm();
      this._infoUnit = infoUnit;
      this.updateForm(infoUnit);
      this.checkInfoUnitStatus(infoUnit.status);
    }
  }

  @Output() onChangePartnerName = new EventEmitter<boolean>();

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

  createInitialForm() {
    this.formGroup100 = this.fb.group({
      id: [null],
      category: [null, Validators.required],
      refObjectId: [null, Validators.required],
      prePaid: [null, Validators.requiredTrue],
      paymentMethodId: [null, Validators.required],
      subCategory: [null]
    });

    this.formGroup150 = this.fb.group({
      partnerId: [null, Validators.required],
      partner: this.fb.group({
        id: [null],
        name: [null, Validators.required],
        strasse: [null],
        hausnummer: [null],
        plz: [null],
        ort: [null],
        telefonnummer: [null],
        email: [null],
        website: [null],
        kontaktperson: [null]
      })
    });

    this.formGroup200 = this.formGroup = this.fb.group({
      billNumber: [null, Validators.required],
      date: [null, Validators.required],
      positions: this.fb.array([
        this.fb.group({
          konto: [null, Validators.required],
          netto: [null, Validators.required],
          taxRate: [null, Validators.required],
          cost1: [null, Validators.required],
          cost2: [null, Validators.required]
        })
      ])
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

    this.formGroup100.patchValue(infoUnit);
    this.formGroup150.patchValue(infoUnit);
    this.formGroup200.patchValue(infoUnit);
  }

  checkInfoUnitStatus(status) {
    if (status < 100) {
      this.preRegistrationPanelState = true;
      this.partnerPanelState = false;
      this.detailsRegistrationPanelState = false;
    }
    if ((100 <= status) && (status < 150)) {
      this.preRegistrationPanelState = false;
      this.partnerPanelState = true;
      this.detailsRegistrationPanelState = false;
    }
    if ((150 <= status) && (status < 200)) {
      this.preRegistrationPanelState = false;
      this.partnerPanelState = false;
      this.detailsRegistrationPanelState = true;
    }
  }

  addNewPartner() {
    this.formGroup150.reset();
    this.partnerPanelState = true;
  }

  getValue(path) {
    return this.formGroup.get(path).value || '';
  }

  setValue(key, value) {
    this.formGroup.patchValue({[key]: value});
  }

  getFormValues() {
    return {...this.formGroup100.value, partner: this.formGroup150.controls.partner.value, accounting: this.formGroup200.value};
  }

  resetForm() {
    if (this.formGroup) {
      this.formGroup.reset();
      this.formGroup.clearValidators();
    }
  }

  setPartner(partner) {
    this.formGroup150.controls.partner.patchValue(partner);
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormArray) {
        for (const control1 of control.controls) {
          if (control1 instanceof FormControl) {
            control1.markAsTouched({onlySelf: true});
          }
          if (control1 instanceof FormGroup) {
            this.validateAllFormFields(control1);
          }
        }
      }
      if (control instanceof FormControl) {
        control.markAsTouched({onlySelf: true});
      }
      // This if for situation when control is a FormGroup
      // else if (control instanceof FormGroup) {
      //   this.validateAllFormFields(control);
      // }
    });
  }

  proceed(status) {
    if (status === 100) {
      if (this.formGroup100.valid) {
        this.infoUnitService.proceed(this.getFormValues(), status).subscribe();
      } else {
        this.preRegistrationPanelState = true;
        this.validateAllFormFields(this.formGroup100);
      }
    } else if (status === 150) {
      if (this.formGroup100.valid && this.formGroup150.valid) {
        this.infoUnitService.proceed(this.getFormValues(), status).subscribe();
      } else {
        if (this.formGroup100.invalid) {
          this.preRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup100);
        }
        if (this.formGroup150.invalid) {
          this.validateAllFormFields(this.formGroup150);
        }
      }
    } else if (status === 200) {
      if (this.formGroup100.valid && this.formGroup150.valid && this.formGroup200.valid) {
        this.infoUnitService.proceed(this.getFormValues(), status).subscribe();
      } else {
        if (this.formGroup100.invalid) {
          this.preRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup100);
        }
        if (this.formGroup150.invalid) {
          this.validateAllFormFields(this.formGroup150);
        }
        if (this.formGroup200.invalid) {
          this.detailsRegistrationPanelState = true;
          this.validateAllFormFields(this.formGroup200);
        }
      }
    }
  }
}
