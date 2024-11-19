import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Partner, PartnerConnection } from '@app/shared/grapql/graphql-types/partner.type';
import { PARTNERS } from '@app/shared/grapql/graphql-queries/partner.query';

@Injectable({
  providedIn: 'root',
})
export class PartnerGraphqlService {
  private partners: Partner[];

  partners$: BehaviorSubject<Partner[]> = new BehaviorSubject([]);

  constructor(private apollo: Apollo) {
    this.loadPartners({
      pageContext: {},
    }).subscribe((res) => {
      this.partners = res.edges.map((edge) => edge.node);
      this.partners$.next(this.partners);
    });
  }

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
}
