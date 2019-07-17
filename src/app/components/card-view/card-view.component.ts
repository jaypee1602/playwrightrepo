import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'do-card-view',
  templateUrl: './card-view.component.html',
  styleUrls: ['./card-view.component.scss']
})
export class CardViewComponent implements OnInit {

  @Input()
  public title: string;

  constructor() {
  }

  ngOnInit() {
  }

}
