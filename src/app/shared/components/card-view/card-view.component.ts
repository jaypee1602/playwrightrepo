import { Component, Input } from '@angular/core';

@Component({
  selector: 'do-card-view',
  templateUrl: './card-view.component.html',
  styleUrls: ['./card-view.component.scss'],
})
export class CardViewComponent {
  @Input() public title: string;

  @Input() public newWidget = false;
}
