import {Pipe, PipeTransform} from '@angular/core';
import {Observable} from 'rxjs';
import { AccountService } from '@app/core/services';


@Pipe({
  name: 'accountNumber',
})

export class AccountNumberPipe implements PipeTransform {

  constructor(
    private accountService: AccountService,
  ) {
  }

  transform(id: number): Observable<number> {
    if (!id) {
      return null;
    }
    return this.accountService.getAccountNumberById(id);
  }
}
