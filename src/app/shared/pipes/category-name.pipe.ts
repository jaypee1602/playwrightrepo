import { TranslateService } from '@ngx-translate/core';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryName',
})
export class CategoryNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {}

  transform(category: string): string {
    return (
      category && this.translateService.instant(`categoriesLabels.${category}`)
    );
  }
}
