import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { AccountService } from '@app/core/services';

@Pipe({
  name: 'accountNumber',
})
export class AccountNumberPipe implements PipeTransform {
  constructor(private accountService: AccountService) {}

  transform(id: number, tax?: { includeTax: boolean }): Observable<number> {
    // console.log();
    this.accountService.getAccountNumberById(id).subscribe((val) => console.log(val));
    return id ? this.accountService.getAccountNumberById(id) : null;
  }
}
