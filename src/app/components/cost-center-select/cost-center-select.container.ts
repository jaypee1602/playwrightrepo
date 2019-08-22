import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'do-cost-center-select-container',
  templateUrl: './cost-center-select.container.html',
})
export class CostCenterSelectContainer implements OnInit {

  _formGroup: FormGroup;

  costLists = [
    {
      id: 1,
      name: 'Item1'
    },
    {
      id: 2,
      name: 'Item2'
    },
    {
      id: 3,
      name: 'Item3'
    }
  ];

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() controlName: string;

  @Input() selectedCostId: number;

  @Input() title: string;

  @Output() onSelectCost = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this._formGroup = this.fb.group({
      [this.controlName]: ['']
    });
  }

  ngOnInit() {
  }

}
