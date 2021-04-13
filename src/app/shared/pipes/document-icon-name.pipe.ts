import { TranslateService } from '@ngx-translate/core';
import { Pipe, PipeTransform } from '@angular/core';
import { Categories } from '@app/core/models';

@Pipe({
  name: 'documentIconName',
})
export class DocumentIconNamePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {}

  transform(categoryName: string): string {
    switch (categoryName) {
      case this.translateService.instant('categoriesLabels.ALL_CATEGORIES_NAME'):
        return 'library_books';
      case Categories.INCOMING_INVOICE:
        return 'note_add';
      case Categories.OUTGOING_INVOICE:
        return 'menu_book';
      case Categories.DEBIT_CONTRACT:
      case Categories.CREDIT_CONTRACT:
        return 'storage';
      case Categories.IMPORTANT_DOCUMENT:
        return 'feed';
      default:
        return '';
    }
  }
}
