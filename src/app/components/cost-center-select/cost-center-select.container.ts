import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-cost-center-select-container',
  templateUrl: './cost-center-select.container.html',
})
export class CostCenterSelectContainer implements OnInit {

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

  @Input() selectedCostId: number;

  @Input() title: string;

  @Output() onSelectCost = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

}
