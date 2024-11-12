import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { BANK_CONNECTIONS } from '@app/shared/grapql/graphql-queries';
import { BankConnectionType } from '@app/shared/grapql/graphql-types';

@Injectable({
  providedIn: 'root',
})
export class BankGraphqlService {
  private bankConnectionQueryRef: QueryRef<{ bankConnections: BankConnectionType[] }>;

  constructor(private apollo: Apollo) {}

  public getBankConnections(): QueryRef<{ bankConnections: BankConnectionType[] }> {
    this.bankConnectionQueryRef = this.apollo.watchQuery<{
      bankConnections: BankConnectionType[];
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: BANK_CONNECTIONS,
    });

    return this.bankConnectionQueryRef;
  }
}
