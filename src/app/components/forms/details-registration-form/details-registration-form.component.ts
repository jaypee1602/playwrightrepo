import {Component, Input, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-details-registration-form',
  templateUrl: './details-registration-form.component.html',
  styleUrls: ['./details-registration-form.component.scss']
})
export class DetailsRegistrationFormComponent implements OnInit {

  cost1;
  cost2;

  summ = {
    netto: 0,
    ust: 0
  };

  taxList = [
    {rate: 0.2, label: '20%'},
    {rate: 0.05, label: '5%'}
  ];

  kontoList = [
    {value: '7000-7010', label: 'some value', id: 1},
    {value: '8000-8010', label: 'some value2', id: 2}
  ];

  _formGroup: FormGroup;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      this._formGroup.get('positions').valueChanges
        .subscribe(value => {
          this.summ = value.reduce((summ, {netto, taxRate}) => {
            return {
              netto: summ.netto + netto,
              ust: summ.ust + netto * taxRate
            };
          }, {netto: 0, ust: 0});
        });
    }
  }

  @Input()
  set defaultCost1(cost: any) {
    this.setDefaultCost(cost, 'cost1');
  }

  @Input()
  set defaultCost2(cost: any) {
    this.setDefaultCost(cost, 'cost2');
  }

  setDefaultCost(cost, name) {
    if (!cost) {
      return;
    }
    this[name] = cost;
    if ((this._formGroup.get('positions') as FormArray).length === 1) {
      this.setValue(name, cost);
    }
  }

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  setValue(key, value) {
    (this._formGroup.controls.positions as FormArray).at(0).patchValue({[key]: value});
  }

  removePosition(index) {
    (this._formGroup.get('positions') as FormArray).removeAt(index);
  }

  createPosition(): FormGroup {
    return this.fb.group({
      konto: [null, Validators.required],
      netto: [null, Validators.required],
      taxRate: [null, Validators.required],
      cost1: [null, Validators.required],
      cost2: [null, Validators.required]
    });
  }

  addPosition(): void {
    (this._formGroup.get('positions') as FormArray).push(this.createPosition());
  }

}
