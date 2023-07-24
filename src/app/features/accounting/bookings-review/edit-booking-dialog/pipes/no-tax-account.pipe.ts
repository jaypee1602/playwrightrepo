import { Pipe, PipeTransform } from '@angular/core';
import { TAX_ACCOUNT_NUMBERS } from '@app/shared/constants';
import { Position } from '@app/shared/models';
import { AccountService } from '@app/shared/services/local';
import { Observable, of } from 'rxjs';

@Pipe({
  name: 'noTaxAccount',
})
export class NoTaxAccountPipe implements PipeTransform {
  constructor(private accountService: AccountService) {}

  public transform(
    positions: Position[],
    config: { showName?: boolean; showNumber?: boolean },
  ): Observable<string | number> {
    const postionsWithoutTax = positions.filter(
      (postion) => !TAX_ACCOUNT_NUMBERS?.includes(postion?.bookingAccountId),
    );
    if (config?.showName) {
      return of(
        this.accountService.getAccountNameString(
          postionsWithoutTax[0]?.bookingAccountId || positions[0]?.bookingAccountId,
        ),
      );
    }
    if (config?.showNumber) {
      return this.accountService.getAccountNumberById(
        postionsWithoutTax[0]?.bookingAccountId || positions[0]?.bookingAccountId,
      );
    }
    return of('');
  }
}
