import { PageContext, PageInfo } from './general.type.type';

export interface WealthReport {
  id: string;
  createdAt: string;
  updatedAt: string;
  uuid: string;
  name: string;
  multipleUnits: boolean;
  createdByUserId: string;
  completed: boolean;
  unitIds: Array<string | number>;
  accountIds: Array<string | number>;
  assetIds: Array<string | number>;
}

export interface WealthReportSearchInput {
  pageContext: PageContext;
  orderBy: WealthReportOrderBy;
  createdByUserId: string;
  name: string;
  completed: boolean;
}

export interface WealthReportConnection {
  edges: WealthReportEdge[];
  pageInfo: PageInfo;
}

export interface WealthReportEdge {
  node: WealthReport;
  cursor: string;
}

export enum WealthReportOrderBy {
  ID = 'ID',
  CREATED_AT = 'CREATED_AT',
  UPDATED_AT = 'UPDATED_AT',
}
