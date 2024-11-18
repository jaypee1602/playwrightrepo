import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { GET_BOOKING_ACCOUNTS_FOR_UNIT } from '@app/shared/grapql/graphql-queries/booking-accounts.query';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Account } from '@app/shared/models';

@Injectable({
  providedIn: 'root',
})
export class BookingAccountService {
  constructor(private apollo: Apollo) {}

  getAccountsForUnit(unitId: string | number): Observable<Account[]> {
    return this.apollo
      .watchQuery({
        query: GET_BOOKING_ACCOUNTS_FOR_UNIT,
        variables: {
          unitId,
        },
      })
      .valueChanges.pipe(map((result: any) => result.data.bookingAccountsForUnit || []));
  }
}
