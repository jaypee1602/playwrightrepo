import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PartnerType} from '@app/core/models';

@Component({
  selector: 'do-widgets-selector',
  templateUrl: './widgets-selector.component.html',
  styleUrls: ['./widgets-selector.component.scss']
})
export class WidgetsSelectorComponent {

  partnerType = PartnerType;

  @Input() type: string;
  @Output() onRemoveWidget = new EventEmitter();

}
