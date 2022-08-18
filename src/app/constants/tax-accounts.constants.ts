import { NodeTypeIds, TaxAccountType, TaxAccountGroup, TaxAccountConditionKey } from '@app/core/models';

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
  1419,
  1413,
  1412,
  3837,
  3804,
  3802,
];

export const STANDARD_TAX_ACCOUNT_GROUPS: TaxAccountGroup[] = [
  {
    id: TaxAccountType.custom,
    value: null,
    label: 'eigene',
    internalId: null,
  },
  {
    id: TaxAccountType['19%'],
    value: 0.19,
    label: '19%',
    internalId: 'I_19',
  },
  {
    id: TaxAccountType['7%'],
    value: 0.07,
    label: '7%',
    internalId: 'I_7',
  },
];

export const REVERSE_CHARGE_TAX_ACCOUNT_GROUPS: TaxAccountGroup[] = [
  {
    value: 0.19,
    label: 'RC 19%',
    id: TaxAccountType.RC19,
    internalId: 'I_RC_19',
  },
  {
    value: 0.19,
    label: 'IG Erw 19%',
    id: TaxAccountType.IG19,
    internalId: 'I_RC_ICA_19',
  },
  {
    value: 0.07,
    label: 'IG Erw 7%',
    id: TaxAccountType.IG7,
    internalId: 'I_RC_ICA_7',
  },
];

export const IG_TAX_ACCOUNT_TYPES: string[] = [TaxAccountType.IG19, TaxAccountType.IG7];

export const REVERSE_CHARGE_TAX_ACCOUNT_TYPES: string[] = [TaxAccountType.RC19, ...IG_TAX_ACCOUNT_TYPES];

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
  [getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.custom), 1400],
  [getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.custom), 1403],
  [getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.custom), 1410],
  [getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.custom), 1410],
  [getConditionKey(false, false, NodeTypeIds.RefEnterprise, TaxAccountType.custom), 3800],
  [getConditionKey(false, false, NodeTypeIds.RefEstate, TaxAccountType.custom), 3803],

  [getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType['19%']), 1406],
  [getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType['19%']), 1406],
  [getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType['19%']), 1416],
  [getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType['19%']), 1416],
  [getConditionKey(false, false, NodeTypeIds.RefEnterprise, TaxAccountType['19%']), 3806],
  [getConditionKey(false, false, NodeTypeIds.RefEstate, TaxAccountType['19%']), 3806],

  [getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType['7%']), 1401],
  [getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType['7%']), 1401],
  [getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType['7%']), 1411],
  [getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType['7%']), 1411],
  [getConditionKey(false, false, NodeTypeIds.RefEnterprise, TaxAccountType['7%']), 3801],
  [getConditionKey(false, false, NodeTypeIds.RefEstate, TaxAccountType['7%']), 3801],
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
    { creditAccountNumber: 3837, debitAccountNumber: 1419 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.RC19),
    { creditAccountNumber: 3837, debitAccountNumber: 1419 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1404 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1413 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.IG19),
    { creditAccountNumber: 3804, debitAccountNumber: 1413 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEnterprise, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1402 },
  ],
  [
    getConditionKey(true, false, NodeTypeIds.RefEstate, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1402 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEnterprise, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1412 },
  ],
  [
    getConditionKey(true, true, NodeTypeIds.RefEstate, TaxAccountType.IG7),
    { creditAccountNumber: 3802, debitAccountNumber: 1412 },
  ],
]);

export const TAX_ACCOUNT_GROUP_ID_TO_UNDERSCORED_ID = {
  [TaxAccountType.custom]: 'CUSTOM',
  [TaxAccountType['19%']]: 'STANDARD_19',
  [TaxAccountType['7%']]: 'STANDARD_7',
  [TaxAccountType.RC19]: 'RC_19',
  [TaxAccountType.IG19]: 'IG_ERW_19',
  [TaxAccountType.IG7]: 'IG_ERW_7',
};

export const TAX_ACCOUNT_GROUP_ID_TO_LABEL = {
  [TaxAccountType.custom]: 'eigene',
  [TaxAccountType['19%']]: '19%',
  [TaxAccountType['7%']]: '7%',
  [TaxAccountType.RC19]: 'RC 19%',
  [TaxAccountType.IG19]: 'IG Erw 19%',
  [TaxAccountType.IG7]: 'IG Erw 7%',
};
