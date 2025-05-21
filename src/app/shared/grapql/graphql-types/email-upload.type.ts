import { PageContext, PageInfo } from './general.type.type';

export interface DocumentUploadEmailInput {
  email: string;
}

export interface DocumentUploadEmail {
  id: number;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentUploadEmailDeleted {
  email: string;
}

export interface DocumentUploadEmailWhitelistConnection {
  edges: DocumentUploadEmailEdge[];
  pageInfo: PageInfo;
}

export interface DocumentUploadEmailEdge {
  node: DocumentUploadEmail;
}

export interface DocumentUploadEmailWhitelistInput {
  email: string;
  orderBy: string;
  pageContext: PageContext;
}

export const EMAIL_UPLOAD_DEFAULT_PAGE_SIZE = 10;

export enum EmailPageSortProperties {
  EMAIL = 'EMAIL',
  DATE = 'DATE',
}
