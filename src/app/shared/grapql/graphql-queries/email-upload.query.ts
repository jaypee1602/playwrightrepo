import { gql } from 'apollo-angular';

export const GET_DOCUMENT_UPLOADED_EMAILS = gql`
  query getAllDocumentUploadEmails($input: DocumentUploadEmailWhitelistInput!) {
    getAllDocumentUploadEmails(input: $input) {
      edges {
        node {
          id
          email
          createdAt
          updatedAt
        }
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

export const CREATE_DOCUMENT_UPLOADED_EMAIL = gql`
  mutation createDocumentUploadEmail($input: DocumentUploadEmailInput!) {
    createDocumentUploadEmail(input: $input) {
      email
    }
  }
`;

export const DELETE_DOCUMENT_UPLOADED_EMAIL = gql`
  mutation deleteDocumentUploadEmail($email: String!) {
    deleteDocumentUploadEmail(email: $email) {
      email
    }
  }
`;

export const GET_WORKSPACE_EMAIL = gql`
  query getWorkspaceEmail {
    getWorkspaceEmail
  }
`;
