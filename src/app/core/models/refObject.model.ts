export enum NodeTypeIds {
  RefRoot = 'RefRoot',
  RefEnterprise = 'RefEnterprise',
  RefPerson = 'RefPerson',
  RefEstate = 'RefEstate'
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
