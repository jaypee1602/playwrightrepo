import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BANK_ACCOUNTS } from '@app/shared/grapql/graphql-queries/bank-accounts.query';
import { BankConnectionType } from '@app/shared/grapql/graphql-types/bank.type';
import { BankAccountHistoryAggregationInterval } from '@app/shared/grapql/graphql-types/securities.type';

@Injectable({
  providedIn: 'root',
})
export class BankAccountsGraphqlService {
  constructor(private apollo: Apollo) {}

  bankAccountById(id: string): Observable<BankConnectionType[]> {
    return this.apollo
      .watchQuery<{ bankConnections: BankConnectionType[] }>({
        query: BANK_ACCOUNTS,
        fetchPolicy: 'no-cache',
        variables: {
          id,
        },
      })
      .valueChanges.pipe(map((result) => result.data.bankConnections));
  }

  getBankConnections(
    interval: BankAccountHistoryAggregationInterval = undefined,
  ): Observable<BankConnectionType[]> {
    return this.apollo
      .watchQuery<{ bankConnections: BankConnectionType[] }>({
        query: BANK_ACCOUNTS,
        fetchPolicy: 'no-cache',
        variables: {
          interval,
        },
      })
      .valueChanges.pipe(map((result) => result.data.bankConnections || []));
  }
}
