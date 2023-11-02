import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Pipe({
  name: 'translateStatus',
  pure: false,
})
export class TranslateStatusPipe implements PipeTransform {
  constructor(private translate: TranslateService) {}

  transform(value: string): string {
    const key = `statuses.${value}`;
    return this.translate.instant(key);
  }
}
