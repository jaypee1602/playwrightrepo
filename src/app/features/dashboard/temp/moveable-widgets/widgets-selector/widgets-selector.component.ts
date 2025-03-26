import { Component, Input } from '@angular/core';
import { PartnerType } from '@app/shared/models';
import { WidgetName } from '@app/shared/constants';

@Component({
  selector: 'do-widgets-selector',
  templateUrl: './widgets-selector.component.html',
  styleUrls: ['./widgets-selector.component.scss'],
})
export class WidgetsSelectorComponent {
  partnerType = PartnerType;

  widgetName = WidgetName;

  @Input() type: string;

  @Input() unitId: number;
}
