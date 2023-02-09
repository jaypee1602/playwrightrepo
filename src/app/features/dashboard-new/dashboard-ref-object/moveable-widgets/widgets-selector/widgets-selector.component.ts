import { Component, Input } from '@angular/core';
import { PartnerType } from '@app/core/models';
import { WidgetName } from '@app/constants';

@Component({
  selector: 'do-widgets-selector',
  templateUrl: './widgets-selector.component.html',
  styleUrls: ['./widgets-selector.component.scss'],
})
export class WidgetsSelectorComponent {
  partnerType = PartnerType;

  widgetName = WidgetName;

  @Input() type: string;
}
