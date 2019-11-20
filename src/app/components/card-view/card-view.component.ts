import {Component, EventEmitter, Input, Output, OnInit} from '@angular/core';

@Component({
  selector: 'do-card-view',
  templateUrl: './card-view.component.html',
  styleUrls: ['./card-view.component.scss']
})
export class CardViewComponent implements OnInit {

  @Input() public title: string;

  @Input() public showButton: boolean;

  @Output() onRemoveWidget = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
