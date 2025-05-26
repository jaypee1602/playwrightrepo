import { RefObjectService } from '@app/shared/services/local';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'refObjectName',
})
export class RefObjectNamePipe implements PipeTransform {
  constructor(private refObjectService: RefObjectService) { }

  transform(id: number | string): string {
    if (!id || isNaN(Number(id))) {
      return null;
    }

    return this.refObjectService.getRefObjectName(Number(id));
  }
}
