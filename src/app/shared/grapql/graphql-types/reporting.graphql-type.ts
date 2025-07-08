import { PageContext, PageInfo } from './general.type.type';

/**
 * @deprecated The method should not be used
 */
export interface WealthReport {
  id: string;
  createdAt: string;
  updatedAt: string;
  uuid: string;
  name: string;
  multipleUnits: boolean;
  createdByUserId: string;
  completed: boolean;
  unitIds: (string | number)[];
  accountIds: (string | number)[];
  assetIds: (string | number)[];
}

/**
 * @deprecated The method should not be used
 */
export interface WealthReportSearchInput {
  pageContext: PageContext;
  orderBy: WealthReportOrderBy;
  createdByUserId: string;
  name: string;
  completed: boolean;
}

/**
 * @deprecated The method should not be used
 */
export interface WealthReportConnection {
  edges: WealthReportEdge[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface WealthReportEdge {
  node: WealthReport;
  cursor: string;
}

/**
 * @deprecated The method should not be used
 */
export enum WealthReportOrderBy {
  ID = 'ID',
  CREATED_AT = 'CREATED_AT',
  UPDATED_AT = 'UPDATED_AT',
}
