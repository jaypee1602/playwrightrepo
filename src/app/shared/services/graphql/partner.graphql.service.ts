import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { PARTNERS } from '@app/shared/grapql/graphql-queries/partner.query';
import { Partner, PartnerConnection } from '@app/shared/grapql/graphql-types/partner.type';

@Injectable({
  providedIn: 'root',
})
export class PartnerGraphqlService {
  private partners: Partner[];

  constructor(private apollo: Apollo) {
    this.loadPartners({
      pageContext: {},
    }).subscribe((res) => {
      this.partners = res.edges.map((edge) => edge.node);
    });
  }

  loadPartners(params): Observable<PartnerConnection> {
    return this.apollo
      .watchQuery<{ partners: PartnerConnection }>({
        query: PARTNERS,
        fetchPolicy: 'no-cache',
        variables: {
          input: {
            ...params,
          },
        },
      })
      .valueChanges.pipe(map((result) => result.data.partners));
  }

  getPartnerByID(id: number | string): Partner {
    return this.partners.find((partner) => partner.id === id?.toString());
  }

  get getPartners(): Partner[] {
    return this.partners;
  }
}
