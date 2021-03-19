import { TranslateService } from '@ngx-translate/core';
import { Pipe, PipeTransform } from '@angular/core';
import { PARTNER_PANEL_NAMES } from '@app/constants';

@Pipe({
  name: 'partnerPanelName',
})
export class PartnerPanelNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {}

  transform(category: string): string {
    return (
      (PARTNER_PANEL_NAMES[category] &&
        this.translateService.instant(PARTNER_PANEL_NAMES[category])) ||
      this.translateService.instant(PARTNER_PANEL_NAMES.DEFAULT_NAME)
    );
  }
}
