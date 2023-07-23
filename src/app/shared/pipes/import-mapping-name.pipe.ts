import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { getImportMappingsByRefObjectId } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ImportMapping } from '@app/shared/models';

@Pipe({
  name: 'importMappingName',
})
export class ImportMappingNamePipe implements PipeTransform {
  constructor(private store: Store<State>) {}

  transform(id: number, refObjectId: number): Observable<string> {
    if (!id || !refObjectId) {
      return null;
    }
    return this.store.select(getImportMappingsByRefObjectId, refObjectId).pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map((mappings: ImportMapping[]) => {
        const mapping = mappings.find((account) => account.id === id)?.name;
        return mapping || null;
      }),
    );
  }
}
