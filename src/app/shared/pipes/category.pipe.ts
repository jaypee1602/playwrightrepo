import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { pluck } from 'rxjs/operators';
import { getInfoUnitById } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@Pipe({
  name: 'category',
})
export class CategoryPipe implements PipeTransform {
  constructor(private store: Store<State>) {}

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.store.select(getInfoUnitById, id).pipe(pluck('category'));
  }
}
