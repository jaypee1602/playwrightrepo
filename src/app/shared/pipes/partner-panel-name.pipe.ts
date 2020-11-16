import {Pipe, PipeTransform} from '@angular/core';
import {PARTNER_PANEL_NAMES} from '@app/constants';

@Pipe({
  name: 'partnerPanelName',
})

export class PartnerPanelNamePipe implements PipeTransform {
  transform(category: string): string {
    return PARTNER_PANEL_NAMES[category] || PARTNER_PANEL_NAMES.DEFAULT_NAME;
  }
}
