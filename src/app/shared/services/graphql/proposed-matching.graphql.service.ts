import { Injectable } from '@angular/core';
import {
  APPROVE_PROPOSED_MATCHINGS,
  GENERATE_PROPOSALS,
  PROPOSED_MATCHINGS,
  REJECT_PROPOSED_MATCHINGS,
} from '@app/shared/grapql/graphql-queries/proposed-matching.query';
import {
  ProposedMatchingConnection,
  ProposedMatchingSearchInput,
} from '@app/shared/grapql/graphql-types/proposed-matching.graphql-type';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProposedMatchingGraphqlService {
  saveSearchInput = null;

  constructor(private apollo: Apollo) {}

  getProposedMatching(
    searchInput: Partial<ProposedMatchingSearchInput>,
  ): Observable<ProposedMatchingConnection> {
    this.saveSearchInput = searchInput;
    return this.apollo
      .watchQuery<{ proposedMatchings: ProposedMatchingConnection }>({
        query: PROPOSED_MATCHINGS,
        fetchPolicy: 'network-only',
        variables: {
          searchInput: this.saveSearchInput,
        },
      })
      .valueChanges.pipe(map((result) => result.data.proposedMatchings));
  }

  approveProposedMatchings(ids: string[]) {
    return this.apollo.mutate({
      mutation: APPROVE_PROPOSED_MATCHINGS,
      fetchPolicy: 'network-only',
      variables: {
        ids,
      },
      refetchQueries: [
        {
          query: PROPOSED_MATCHINGS,
          variables: {
            searchInput: this.saveSearchInput,
          },
        },
      ],
    });
  }

  rejectProposedMatchings(ids: string[]) {
    return this.apollo.mutate({
      mutation: REJECT_PROPOSED_MATCHINGS,
      fetchPolicy: 'network-only',
      variables: {
        ids,
      },
      refetchQueries: [
        {
          query: PROPOSED_MATCHINGS,
          variables: {
            searchInput: this.saveSearchInput,
          },
        },
      ],
    });
  }
<<<<<<< HEAD

  generateProposals() {
    return this.apollo.mutate({
      mutation: GENERATE_PROPOSALS,
      fetchPolicy: 'network-only',
      refetchQueries: [
        {
          query: PROPOSED_MATCHINGS,
          variables: {
            searchInput: this.saveSearchInput,
          },
        },
      ],
    });
  }
=======
>>>>>>> e5bc649f4e299b61ad4d0fddfac913d399985acb
}
