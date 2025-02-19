import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { BankTransactionConnection, BankTransactionSearchInput } from '@app/shared/grapql/graphql-types';
import { TRANSACTIONS_QUERY } from '@app/shared/grapql/graphql-queries';

@Injectable({
  providedIn: 'root',
})
export class TransactionGraphqlService {
  private bankTransactionQueryRef: QueryRef<{ bankTransactions: BankTransactionConnection }>;

  constructor(private apollo: Apollo) {}

  loadTransactions(params: BankTransactionSearchInput): Observable<BankTransactionConnection> {
    this.bankTransactionQueryRef = this.apollo.watchQuery<{ bankTransactions: BankTransactionConnection }>({
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: TRANSACTIONS_QUERY,
      variables: {
        input: {
          ...params,
        },
      },
    });
    return this.bankTransactionQueryRef.valueChanges.pipe(map((result) => result.data?.bankTransactions));
  }

  resetTransactionTable() {
    this.bankTransactionQueryRef.refetch();
  }
}
