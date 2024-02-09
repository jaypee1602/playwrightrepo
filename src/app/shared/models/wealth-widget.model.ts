export interface WealthWidget {
  unit: WealthWidgetUnit;
  financialAssetMarketValue: number;
  bankAccountValue: number;
  loanValue: number;
}

interface WealthWidgetUnit {
  id: string;
  name: string;
  type: string;
}

export enum WealthWidgetUnitTypes {
  ENTERPRISE = 'ENTERPRISE',
  PERSON = 'PERSON',
  REAL_ESTATE = 'REAL_ESTATE',
}
