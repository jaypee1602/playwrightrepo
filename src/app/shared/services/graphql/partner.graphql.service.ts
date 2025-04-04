import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { BehaviorSubject, map, Observable } from 'rxjs';
import {
  CreatePartnerInput,
  Partner,
  PartnerConnection,
} from '@app/shared/grapql/graphql-types/partner.type';
import {
  CREATE_PARTNER,
  PARTNERS,
  ADD_PREFERRED_ACCOUNT_TO_PARTNER,
} from '@app/shared/grapql/graphql-queries/partner.query';
import { SimpleBankConnection } from '@app/shared/grapql/graphql-types';
import type { MutationResult } from 'apollo-angular/types';

@Injectable({
  providedIn: 'root',
})
export class PartnerGraphqlService {
  private partners: Partner[];

  partners$: BehaviorSubject<Partner[]> = new BehaviorSubject([]);

  constructor(private apollo: Apollo) {}

  loadPartners(params): Observable<PartnerConnection> {
    return this.apollo
      .watchQuery<{ partners: PartnerConnection }>({
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: PARTNERS,
        variables: {
          input: {
            ...params,
          },
        },
      })
      .valueChanges.pipe(map((result) => result.data.partners));
  }

  createPartner(input: CreatePartnerInput): Observable<MutationResult<{ createPartner: Partner }>> {
    return this.apollo.mutate<{
      createPartner: Partner;
    }>({
      mutation: CREATE_PARTNER,
      variables: {
        input,
      },
    });
  }

  addPreferredAccountToPartner(
    partnerId: string,
    bookingAccountId: string,
  ): Observable<
    MutationResult<{ upsertPartnerPreferredBookingAccount: { partnerId: string; bookingAccountId: string } }>
  > {
    return this.apollo.mutate<{
      upsertPartnerPreferredBookingAccount: { partnerId: string; bookingAccountId: string };
    }>({
      mutation: ADD_PREFERRED_ACCOUNT_TO_PARTNER,
      variables: {
        partnerId,
        bookingAccountId,
      },
    });
  }

  getPreferredIban(id: string) {
    return this.partners
      .find((partner) => partner.id === id)
      ?.bankConnections.find((bankConnection) => bankConnection.preferred)?.iban;
  }

  getPartnerByID(id: number | string): Partner {
    return this.partners.find((partner) => partner.id === id?.toString());
  }

  get getPartners(): Partner[] {
    return this.partners;
  }

  getPreferredConnection(connections: SimpleBankConnection[]): SimpleBankConnection {
    return connections.find((bankConnection) => bankConnection.preferred);
  }
}
