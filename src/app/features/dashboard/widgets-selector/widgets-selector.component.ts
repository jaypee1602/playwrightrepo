import {Component, Input} from '@angular/core';

@Component({
  selector: 'do-widgets-selector',
  templateUrl: './widgets-selector.component.html',
  styleUrls: ['./widgets-selector.component.scss']
})
export class WidgetsSelectorComponent {

  @Input() type: string;

}
