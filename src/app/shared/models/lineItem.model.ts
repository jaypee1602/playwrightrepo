// TODO: provide interface from generated openApi when lineItems type would be fixed (incorrect lineItemList)
export interface LineItem {
  id: number;
  lineItemList: LineItemList[];
  description?: string;
  uuid: string;
  created: string;
  updated?: string;
}

export interface LineItemList {
  id: number;
  amount?: number;
  amountExVat?: number;
  vatPercentage?: number;
  vatAmount?: number;
  title?: string;
  uuid?: string;
  created?: string;
  updated?: string;
  amountEach?: number;
  description?: string;
  quantity?: number;
  sku?: string;
  vatCode?: string;
}
