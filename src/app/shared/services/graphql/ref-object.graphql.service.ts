import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import {
  UpsertOrgUnitSharesInput,
  UpsertOrgUnitSharesParentsInput,
} from '@app/shared/grapql/graphql-types/ref-object.graphql-type';
import { MUTATION_SHARE, UNIT_SHARES } from '@app/shared/grapql/graphql-queries/ref-object.query';

@Injectable({
  providedIn: 'root',
})
export class RefObjectGraphqlService {
  constructor(private apollo: Apollo) {}

  getOrgUnitSharesByChildId(id: Partial<string>): Observable<UpsertOrgUnitSharesParentsInput[]> {
    return this.apollo
      .watchQuery<{ orgUnitSharesByChildId: UpsertOrgUnitSharesParentsInput[] }>({
        query: UNIT_SHARES,
        fetchPolicy: 'no-cache',
        variables: {
          id,
        },
      })
      .valueChanges.pipe(map((result) => result.data.orgUnitSharesByChildId));
  }

  // type is missing

  upsertOrgUnitShare(input: Partial<UpsertOrgUnitSharesInput>) {
    return this.apollo.mutate({
      mutation: MUTATION_SHARE,
      variables: {
        input,
      },
    });
  }
}
