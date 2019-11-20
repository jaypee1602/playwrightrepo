import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-cost-center-select',
  templateUrl: './cost-center-select.component.html',
  styleUrls: ['./cost-center-select.component.scss']
})
export class CostCenterSelectComponent implements OnInit {

  @Input() costLists: any;
  @Input() selectedCostId: number;
  @Input() title: string;
  @Input() formGroup: FormGroup;

  @Output() onSelectCost = new EventEmitter<number>();

  constructor() {
  }

  ngOnInit() {
  }

  selectCost(id) {
    if (id) {
      const costCenter = this.costLists.find(cost => cost.id === id);
      this.formGroup.patchValue({name: costCenter.name});
      this.onSelectCost.emit(costCenter);
    } else {
      this.onSelectCost.emit(null);
    }
  }

}
