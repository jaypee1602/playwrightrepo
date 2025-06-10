import { gql } from 'apollo-angular';

export const CREATE_DOCUMENT_ASSIGN = gql`
  mutation createDocumentAssign($paymentInstanceId: ID!, $assignType: DocumentAssignType!) {
    createDocumentAssign(paymentInstanceId: $paymentInstanceId, assignType: $assignType) {
      id
    }
  }
`;
