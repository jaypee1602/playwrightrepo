import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { getInfoUnitById } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@Pipe({
  name: 'infoUnit',
})
export class InfoUnitPipe implements PipeTransform {
  constructor(private store: Store<State>) {}

  public transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.store.select(getInfoUnitById, id);
  }
}
