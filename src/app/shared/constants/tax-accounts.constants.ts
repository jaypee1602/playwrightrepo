import {
  NodeTypeIds,
  TaxAccountConditionKey,
  TaxAccountGroup,
  TaxAccountType,
  TaxTypes,
} from '@app/shared/models';

export enum StandardTaxAccountNumbersForOCR {
  custom = 1400,
  '19%' = 1406,
  '7%' = 1401,
}

export const CUSTOM_TAX_ACCOUNT_NUMBERS = [1400, 1403, 1410, 3800, 3803];

export const STANDARD_TAX_ACCOUNT_NUMBERS = [
  ...CUSTOM_TAX_ACCOUNT_NUMBERS,
  1401,
  1406,
  1411,
  1416,
  3801,
  3806,
];

export const TAX_ACCOUNT_NUMBERS = [
  ...STANDARD_TAX_ACCOUNT_NUMBERS,
  1402,
  1404,
  1407,
  1408,
  1419,
  1413,
  1412,
  3837,
  3804,
  3802,
  3809,
  3835,
];

export const TAX_TYPES: TaxTypes[] = [
  {
    id: 'VAT_0',
    value: 0,
    label: '0%',
  },
  {
    id: 'VAT_100',
    value: 100,
    label: '100%',
  },
  {
    id: 'QUOTA',
    value: 'QUOTA',
    label: 'eigene',
  },
];

export const INCOMING_TAX_ACCOUNT_GROUPS: TaxAccountGroup[] = [
  {
    id: TaxAccountType.I_NONE,
    value: null,
    label: 'keine',
  },
  {
    id: TaxAccountType.IO,
    value: 0,
    label: '0%',
  },
  {
    id: TaxAccountType.I19,
    value: 0.19,
    label: '19%',
  },
  {
    id: TaxAccountType.I7,
    value: 0.07,
    label: '7%',
  },
];
export const OUTGOING_TAX_ACCOUNT_GROUPS: TaxAccountGroup[] = [
  {
    id: TaxAccountType.O_NONE,
    value: null,
    label: 'keine',
  },
  {
    id: TaxAccountType.O0,
    value: 0,
    label: '0%',
  },
  {
    id: TaxAccountType.O7,
    value: 0.07,
    label: '7%',
  },
  {
    id: TaxAccountType.O19,
    value: 0.19,
    label: '19%',
  },
];

export const REVERSE_CHARGE_TAX_ACCOUNT_GROUPS: TaxAccountGroup[] = [
  {
    id: TaxAccountType.RC19,
    value: 0.19,
    label: 'RC 19%',
  },
  {
    id: TaxAccountType.RC7,
    value: 0.07,
    label: 'RC 7%',
  },
  {
    id: TaxAccountType.IG19,
    value: 0.19,
    label: 'IG Erw 19%',
  },
  {
    id: TaxAccountType.IG7,
    value: 0.07,
    label: 'IG Erw 7%',
  },
];

export const IG_TAX_ACCOUNT_TYPES: string[] = [TaxAccountType.IG19, TaxAccountType.IG7];

export const REVERSE_CHARGE_TAX_ACCOUNT_TYPES: string[] = [
  TaxAccountType.RC19,
  TaxAccountType.RC7,
  ...IG_TAX_ACCOUNT_TYPES,
];

const getConditionKey = (
  isIncomingInvoice: boolean,
  isQuota: boolean,
  refObjectType: NodeTypeIds,
  taxAccountType: TaxAccountType,
): string => {
  const conditionKey: TaxAccountConditionKey = { isIncomingInvoice, isQuota, refObjectType, taxAccountType };
  return JSON.stringify(conditionKey);
};

export const STANDARD_TAX_ACCOUNT_GROUPS_NUMBERS_MAP = new Map([
  [getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.I19), 1406],
  [getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.I19), 1406],
  [getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.I19), 1406],
  [getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.I19), 1406],
  [getConditionKey(false, false, NodeTypeIds.RefEnterprise, TaxAccountType.O19), 3806],
  [getConditionKey(false, false, NodeTypeIds.RefEstate, TaxAccountType.O19), 3806],

  [getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.I7), 1401],
  [getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.I7), 1401],
  [getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.I7), 1401],
  [getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.I7), 1401],
  [getConditionKey(false, false, NodeTypeIds.RefEnterprise, TaxAccountType.O7), 3801],
  [getConditionKey(false, false, NodeTypeIds.RefEstate, TaxAccountType.O7), 3801],
]);

export const REVERSE_CHARGE_TAX_ACCOUNT_GROUPS_NUMBERS_MAP = new Map([
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.RC19),
    { creditAccountNumber: 3837, debitAccountNumber: 1407 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.RC19),
    { creditAccountNumber: 3837, debitAccountNumber: 1407 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.RC19),
    { creditAccountNumber: 3837, debitAccountNumber: 1407 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.RC19),
    { creditAccountNumber: 3837, debitAccountNumber: 1407 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.RC7),
    { creditAccountNumber: 3835, debitAccountNumber: 1408 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.RC7),
    { creditAccountNumber: 3835, debitAccountNumber: 1408 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.RC7),
    { creditAccountNumber: 3835, debitAccountNumber: 1408 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.RC7),
    { creditAccountNumber: 3835, debitAccountNumber: 1408 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.IG19),
    { creditAccountNumber: 3809, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.IG19),
    { creditAccountNumber: 3809, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.IG7),
    { creditAccountNumber: 3809, debitAccountNumber: 1402 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.IG7),
    { creditAccountNumber: 3809, debitAccountNumber: 1402 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1402 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1402 },
  ],
]);

export const TAX_ACCOUNT_GROUP_ID_TO_LABEL = {
  [TaxAccountType.I_NONE]: 'keine',
  [TaxAccountType.IO]: '0%',
  [TaxAccountType.I7]: '7%',
  [TaxAccountType.I19]: '19%',
  [TaxAccountType.O_NONE]: 'keine',
  [TaxAccountType.O0]: '0%',
  [TaxAccountType.O7]: '7%',
  [TaxAccountType.O19]: '19%',
  [TaxAccountType.RC19]: 'RC 19%',
  [TaxAccountType.RC7]: 'RC 7%',
  [TaxAccountType.IG19]: 'IG Erw 19%',
  [TaxAccountType.IG7]: 'IG Erw 7%',
};

export const LIMIT_INPUT_MAX_VALUE = 100000000000;
