import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-liquidity',
  templateUrl: './liquidity.component.html'
})
export class LiquidityComponent implements OnInit {

  @Output() onRemoveWidget = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
