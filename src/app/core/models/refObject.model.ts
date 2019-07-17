export class RefObject {
  clientId: string;
  id: number;
  nodeType: string;
  status?: string;
  nodeIdentifier: string;
  note?: string;
  children?: RefObject[];

  constructor() {
  }
}
