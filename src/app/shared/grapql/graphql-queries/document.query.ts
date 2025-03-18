import { gql } from 'apollo-angular';

export const UPDATE_DOCUMENT = gql`
  mutation updateDocument($input: UpdateDocumentInput!) {
    updateDocument(input: $input) {
      id
      previouslyPaid
      status
      partner {
        id
      }
    }
  }
`;
