import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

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
  positions = [{cost1: null, cost2: null, taxRate: null, netto: 0, konto: null}];
  taxList = [
    {rate: 0.2, label: '20%'},
    {rate: 0.05, label: '5%'}
  ];

  kontoList = [
    {value: '7000-7010', label: 'some value', id: 1},
    {value: '8000-8010', label: 'some value2', id: 2}
  ];

  @Input()
  public formGroup: FormGroup;

  @Input()
  set defaultCost1(cost: any) {
    this.setDefaultCost(cost, 'cost1');
  }

  @Input()
  set defaultCost2(cost: any) {
    this.setDefaultCost(cost, 'cost2');
  }

  setDefaultCost(cost, name) {
    this[name] = cost;
    if (this.positions.length === 1) {
      this.positions[0][name] = cost;
    }
  }

  constructor() {
  }

  ngOnInit() {
  }

  removePosition(index) {
    this.positions.splice(index, 1);
  }

  addPosition() {
    this.positions.push({cost1: this.cost1, cost2: this.cost2, taxRate: null, netto: 0, konto: null});
  }

  calcSum() {
    this.summ = this.positions.reduce((summ, {netto, taxRate}) => {
      summ.netto += netto;
      summ.ust += netto * taxRate;
      return summ;
    }, {netto: 0, ust: 0});
  }

}
