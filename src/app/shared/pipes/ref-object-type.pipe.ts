import { RefObjectService } from '@app/shared/services/local';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'refObjectType',
})
export class RefObjectTypePipe implements PipeTransform {
  constructor(private refObjectService: RefObjectService) {}

  transform(id: number, icon = false): string {
    if (!id) {
      return null;
    }
    if (icon) {
      return this.refObjectService.getRefObjectIcon(id);
    }
    return this.refObjectService.getRefObjectType(id);
  }
}
