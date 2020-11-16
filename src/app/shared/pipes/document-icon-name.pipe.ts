import {Pipe, PipeTransform} from '@angular/core';
import {ALL_CATEGORIES_NAME, Categories} from '@app/core/models';


@Pipe({
  name: 'documentIconName',
})

export class DocumentIconNamePipe implements PipeTransform {

  constructor() {
  }

  transform(categoryName: string): string {
    switch (categoryName) {
      case ALL_CATEGORIES_NAME:
        return 'library_books';
      case Categories.INCOMING_INVOICE:
        return 'note_add';
      case Categories.OUTGOING_INVOICE:
        return 'menu_book';
      case Categories.CONTRACT:
        return 'storage';
      default:
        return '';
    }
  }
}
