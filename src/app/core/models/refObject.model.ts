export enum NodeTypeIds {
  RefRoot = 'REF_ROOT',
  RefEnterprise = 'REF_ENTERPRISE',
  RefPerson = 'REF_PERSON',
  RefEstate = 'REF_ESTATE'
}

export class RefObject {
  clientId: string;
  id: number;
  nodeType: string;
  status?: string;
  nodeIdentifier: string;
  note?: string;
  children?: RefObject[];

  constructor() {
    this.children = [];
  }
}


export class newRefObject {
  id: number;
  uuid: string;
  nodeType: string;
  created: string;
  updated: null;
  nodeIdentifier: string;
  accountingSystem: {
    accountIds: string[]
  };
  description: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    city: string;
    zip: string;
    county: string;
    country: string;
  };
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
