import {Pipe, PipeTransform} from '@angular/core';
import { AccountService } from '@app/core/services';


@Pipe({
  name: 'accountName',
})

export class AccountNamePipe implements PipeTransform {

  constructor(
    private accountService: AccountService,
  ) {
  }

  transform(id: number): string {
    return id ? this.accountService.getAccountNameString(id) : '';
  }
}
