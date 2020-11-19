import {Pipe, PipeTransform} from '@angular/core';
import {CATEGORIES_LABELS} from '@app/constants';

@Pipe({
  name: 'categoryName',
})

export class CategoryNamePipe implements PipeTransform {
  transform(category: string): string {
    return CATEGORIES_LABELS[category] || '';
  }
}
