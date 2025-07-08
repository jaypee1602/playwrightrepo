import { PageContext, PageInfo } from './general.type.type';

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmailInput {
  email: string;
}

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmail {
  id: number;
  email: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmailDeleted {
  email: string;
}

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmailWhitelistConnection {
  edges: DocumentUploadEmailEdge[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmailEdge {
  node: DocumentUploadEmail;
}

/**
 * @deprecated The method should not be used
 */
export interface DocumentUploadEmailWhitelistInput {
  email: string;
  orderBy: string;
  pageContext: PageContext;
}

export const EMAIL_UPLOAD_DEFAULT_PAGE_SIZE = 10;

/**
 * @deprecated The method should not be used
 */
export enum EmailPageSortProperties {
  EMAIL = 'EMAIL',
  DATE = 'DATE',
}
