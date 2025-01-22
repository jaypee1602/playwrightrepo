import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { getPaymentsAll } from '@app/store/entities/payments';
import { Store } from '@ngrx/store';
import { State } from '@app/shared/models';
import { RefObjectService } from '@app/shared/services/local';

@Pipe({
  name: 'refObjectNameByBankAccountId',
})
export class RefObjectNameByBankAccountIdPipe implements PipeTransform {
  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
  ) {}

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.store.select(getPaymentsAll).pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map((bankAccounts) => {
        const refObjectId = bankAccounts.find((account) => account.id === Number(id))?.refObjectId;
        return refObjectId ? this.refObjectService.getRefObjectName(refObjectId) : null;
      }),
    );
  }
}
