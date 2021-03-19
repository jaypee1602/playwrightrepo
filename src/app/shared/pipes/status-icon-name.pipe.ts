import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { UtilsService, RefObjectService } from '@app/core/services';

@Pipe({
  name: 'statusIconName',
})
export class StatusIconNamePipe implements PipeTransform {
  constructor(
    private utilsService: UtilsService,
    private refObjectService: RefObjectService,
  ) {}

  transform(
    refObjectId: number,
    category: string,
    status: string,
  ): Observable<string> {
    return this.refObjectService.refObjects$.pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map((refObjects) =>
        this.utilsService.getIconName(
          category,
          refObjectId,
          refObjects,
          status,
        ),
      ),
    );
  }
}
