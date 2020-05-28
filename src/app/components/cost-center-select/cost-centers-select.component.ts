import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CostCenter} from '@app/core/models';

@Component({
  selector: 'do-cost-centers-select',
  templateUrl: './cost-centers-select.component.html',
})
export class CostCentersSelectComponent implements OnInit, OnChanges {

  _formGroup: FormGroup;
  _costCenters1: CostCenter[];
  _costCenters2: CostCenter[];

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set costCenters1(costCenters1: CostCenter[]) {
    this._costCenters1 = costCenters1;
  }

  @Input() set costCenters2(costCenters2: CostCenter[]) {
    this._costCenters2 = costCenters2;
  }

  @Input() selectedCost1Id: number;

  @Input() selectedCost2Id: number;

  @Input() controlNameCost1: string;

  @Input() controlNameCost2: string;

  @Output() onSelectCost1 = new EventEmitter<any>();

  @Output() onSelectCost2 = new EventEmitter<any>();

  constructor() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
    const currCost1 = changes.costCenters1 && changes.costCenters1.currentValue;
    const currCost2 = changes.costCenters2 && changes.costCenters2.currentValue;
    if (currCost1 && currCost1.length) {
      const id = changes.selectedCost1Id ? changes.selectedCost1Id.currentValue : this.selectedCost1Id;
      if (id) {
        setTimeout(() => this.selectCost1(id), 10);
      }
    }
    if (currCost2 && currCost2.length) {
      const id = changes.selectedCost2Id ? changes.selectedCost2Id.currentValue : this.selectedCost2Id;
      if (id) {
        setTimeout(() => this.selectCost2(id), 10);
      }
    }
  }

  ngOnInit() {
  }

  selectCost1(id) {
    const costCenter = this._costCenters1.find(cost => cost.id === id);
    this.onSelectCost1.emit(costCenter);
  }

  selectCost2(id) {
    const costCenter = this._costCenters2.find(cost => cost.id === id);
    this.onSelectCost2.emit(costCenter);
  }

}
