import { Pipe, PipeTransform } from '@angular/core';
import { AccountService } from '@app/core/services';

@Pipe({
  name: 'accountName',
})
export class AccountNamePipe implements PipeTransform {
  constructor(private accountService: AccountService) {}

  transform(id: number, refId?: number): string {
    if (refId) this.accountService.getBookingAccounts(refId);
    return id ? this.accountService.getAccountNameString(id) : '';
  }
}
