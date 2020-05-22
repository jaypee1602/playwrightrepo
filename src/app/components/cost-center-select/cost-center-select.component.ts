import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CostCenter} from '@app/core/models';

@Component({
  selector: 'do-cost-center-select',
  templateUrl: './cost-center-select.component.html',
  styleUrls: ['./cost-center-select.component.scss']
})
export class CostCenterSelectComponent implements OnInit, OnChanges {

  _costCenters: CostCenter[] = [];
  _disabled: boolean;
  _formGroup: FormGroup;

  @Input() selectedCostId: number;
  @Input() title: string;

  @Input() set costCenters(costCenters: CostCenter[]) {
    this._costCenters = costCenters;
  }

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
    if (disabled && this._formGroup) {
      this.clearSelect();
    }
    const action = disabled ? 'disable' : 'enable';
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup && this._formGroup.controls.id[action](), 10);
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
    if (this._disabled) {
      this.clearSelect();
    }
  }

  @Output() onSelectCost = new EventEmitter<CostCenter>();

  constructor() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.costCenters && changes.costCenters.currentValue && changes.costCenters.currentValue.length) {
      const id = changes.selectedCostId ? changes.selectedCostId.currentValue : this.selectedCostId;
      if (id) {
        // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
        setTimeout(() => this.selectCost(id), 10);
      }
    }
  }

  ngOnInit() {
  }

  clearSelect() {
    this._formGroup.controls.id.patchValue(null);
  }

  selectCost(id) {
    // TODO: check this place on error "Expression has changed after it was checked..."
    if (id) {
      const costCenter = this._costCenters.find(cost => cost.id === id);
      this._formGroup.patchValue({name: costCenter && costCenter.name});
      this.onSelectCost.emit(costCenter);
    } else {
      this.onSelectCost.emit(null);
    }
  }

}
