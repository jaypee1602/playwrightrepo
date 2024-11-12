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
