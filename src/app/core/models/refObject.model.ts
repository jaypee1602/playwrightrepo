export enum NodeTypeIds {
  RefRoot = 'REF_ROOT',
  RefEnterprise = 'REF_ENTERPRISE',
  RefPerson = 'REF_PERSON',
  RefEstate = 'REF_ESTATE'
}

export interface Adress {
  addressLine1: string;
  addressLine2: string;
  city: string;
  zip: string;
  county: string;
  country: string;
}

export interface RefObject {
  id: number;
  uuid: string;
  nodeType: string;
  created: string;
  updated: string;
  nodeIdentifier: string;
  accountingSystem: {
    accountIds: string[]
  };
  description: string;
  initialized?: boolean;
  name?: string;
  firstName?: string;
  lastName?: string;
  address: Adress;
  parentIds: string[];
  childrenIds: string[];
  workspaceId: number;
  paymentAccountIds?: string[];
  taxId?: string;
  vatId?: string;
  registeredOffice?: string;
  formOfOrganisation?: string;
  deductibleInputVAT?: boolean;
}
