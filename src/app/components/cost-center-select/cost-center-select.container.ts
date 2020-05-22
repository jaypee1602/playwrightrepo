import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {CostCenter} from '@app/core/models';

@Component({
  selector: 'do-cost-center-select-container',
  templateUrl: './cost-center-select.container.html',
})
export class CostCenterSelectContainer implements OnInit {

  _formGroup: FormGroup;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() disabled: boolean;

  @Input() costCenters: CostCenter[];

  @Input() selectedCostId: number;

  @Input() title: string;

  @Output() onSelectCost = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this._formGroup = this.fb.group({
      id: ['']
    });
  }

  ngOnInit() {
  }

}
