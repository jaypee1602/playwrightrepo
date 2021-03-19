import { RefObjectService } from '@app/core/services';
import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';

@Pipe({
  name: 'refObjectName',
})
export class RefObjectNamePipe implements PipeTransform {
  constructor(private refObjectService: RefObjectService) {}

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.refObjectService.refObjects$.pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map((refObjects) => {
        const refObject =
          refObjects && refObjects.find((item) => item.id === id);
        return refObject
          ? refObject.name ||
              `${refObject.firstName}${
                refObject.lastName ? ` ${refObject.lastName}` : ''
              }`
          : null;
      }),
    );
  }
}
