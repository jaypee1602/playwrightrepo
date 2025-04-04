import { gql } from 'apollo-angular';

export const PARTNERS = gql`
  query partners($input: PartnerSearchInput) {
    partners(searchInput: $input) {
      edges {
        node {
          id
          bookingAccountId
          company
          type
          name
          email
          street
          zip
          city
          country
          phone1
          phone2
          taxNo
          vatId
          vatId2
          notes
          bankConnections {
            id
            iban
            preferred
            aliasName
          }
        }
        cursor
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const CREATE_PARTNER = gql`
  mutation createPartner($input: CreatePartnerInput!) {
    createPartner(input: $input) {
      id
      bookingAccountId
      company
      type
      name
      email
      street
      zip
      city
      country
      phone1
      phone2
      taxNo
      vatId
      vatId2
      notes
      bankConnections {
        id
        iban
        preferred
        aliasName
      }
    }
  }
`;

export const ADD_PREFERRED_ACCOUNT_TO_PARTNER = gql`
  mutation UpsertPartnerPreferredBookingAccount($partnerId: ID!, $bookingAccountId: ID!) {
    upsertPartnerPreferredBookingAccount(
      input: { partnerId: $partnerId, bookingAccountId: $bookingAccountId }
    ) {
      partnerId
      bookingAccountId
    }
  }
`;
