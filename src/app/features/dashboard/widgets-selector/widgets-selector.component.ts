import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'do-widgets-selector',
  templateUrl: './widgets-selector.component.html',
  styleUrls: ['./widgets-selector.component.scss']
})
export class WidgetsSelectorComponent {

  @Input() type: string;
  @Output() onRemoveWidget = new EventEmitter();

}
