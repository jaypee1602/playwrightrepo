import { gql } from 'apollo-angular';

export const UNIT_SHARES = gql`
  query orgUnitSharesByChildId($id: ID!) {
    orgUnitSharesByChildId(id: $id) {
      parentId
      childId
      share
    }
  }
`;

export const MUTATION_SHARE = gql`
  mutation upsertOrgUnitShare($input: UpsertOrgUnitSharesInput!) {
    upsertOrgUnitShare(orgUnitShares: $input) {
      parentId
      childId
      share
    }
  }
`;
