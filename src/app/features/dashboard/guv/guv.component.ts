import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-guv',
  templateUrl: './guv.component.html'
})
export class GuvComponent implements OnInit {

  @Output() onRemoveWidget = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
