import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-cost-center-select',
  templateUrl: './cost-center-select.component.html',
  styleUrls: ['./cost-center-select.component.scss']
})
export class CostCenterSelectComponent implements OnInit {

  @Input() costLists: any;
  @Input() selectedCostId: number;
  @Input() title: string;

  @Output() onSelectCost = new EventEmitter<number>();

  constructor() {
  }

  ngOnInit() {
  }

  selectCost(event) {
    this.onSelectCost.emit(event.value);
  }

}
