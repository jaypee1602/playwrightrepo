import { Pipe, PipeTransform } from '@angular/core';
import { AccountService } from '@app/shared/services/local';
import { Observable, of } from 'rxjs';

@Pipe({
  name: 'accountName',
})
export class AccountNamePipe implements PipeTransform {
  constructor(private accountService: AccountService) {}

  transform(id: number, refId?: number): Observable<string> {
    if (refId && id) return this.accountService.getAllAccountsNameById(refId, id);
    return id ? of(this.accountService.getAccountNameString(id)) : of('');
  }
}
