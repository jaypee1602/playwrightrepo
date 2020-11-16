import {Pipe, PipeTransform} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll} from '@app/core/entities';
import {Observable} from 'rxjs';
import {distinctUntilChanged, map} from 'rxjs/operators';
import {UtilsService} from '@app/core/services';


@Pipe({
  name: 'statusIconName',
})

export class StatusIconNamePipe implements PipeTransform {

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService
  ) {
  }

  transform(refObjectId: number, category: string, status: string ): Observable<string> {
    return this.store.select(getRefObjectsAll).pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map(refObjects => this.utilsService.getIconName(category, refObjectId, refObjects, status))
    );
  }
}
