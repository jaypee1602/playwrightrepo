export enum ActionItemsEnum {
  COMPLETE_REF_OBJECT_SETUP = 'COMPLETE_REF_OBJECT_SETUP',
  RENEW_BANK_LOGIN = 'RENEW_BANK_LOGIN',
  ASSIGN_BANK_ACCOUNT_TO_REF_OBJECT = 'ASSIGN_BANK_ACCOUNT_TO_REF_OBJECT',
  SET_SAVE_BANK_LOGIN = 'SET_SAVE_BANK_LOGIN',
}

export interface ActionItem {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  actionItemType: ActionItemsEnum;
  description: string;
  bankConnectionId: number;
  bankConnectionName?: string;
  bankName?: string;
  refObjectName?: string;
  refObjectId?: number;
}

export enum ActionItemStatusType {
  created = 'CREATED',
  resolved = 'RESOLVED',
}

export enum BankImportStatusesForWS {
  imported = 'IMPORTED',
  synced = 'SYNCED',
}

export interface BankImportForWS {
  internalIds?: number[];
  status?: BankImportStatusesForWS;
  errorCode?: string;
  errorMessage?: string;
}
