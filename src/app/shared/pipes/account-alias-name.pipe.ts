import { Pipe, PipeTransform } from '@angular/core';
import { AccountService } from '@app/shared/services/local';
import { map, Observable, of } from 'rxjs';

@Pipe({
  name: 'accountAliasName',
})
export class AccountAliasNamePipe implements PipeTransform {
  constructor(private accountService: AccountService) { }

  transform(id: number, refId?: number): Observable<string> {
    if (refId && id) return this.accountService.getAllAccountsAliasNameByIdBankAccounts(refId, id);

    // failover: display account name if alias name is not available
    return id ? of(this.accountService.getAccountNameString(id)) : of('');
  }

}
