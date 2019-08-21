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
  @Input() controlName: string;

  @Output() onSelectCost = new EventEmitter<number>();

  constructor() {
  }

  ngOnInit() {
  }

  selectCost(event) {
    this.onSelectCost.emit(event.value);
  }

}
