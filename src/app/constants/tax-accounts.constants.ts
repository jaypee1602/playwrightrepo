import { NodeTypeIds, TaxAccountType, TaxAccountGroup } from '@app/core/models';

export enum TaxAccountsNumbers {
  eigene = 1400,
  '19%' = 1406,
  '7%' = 1401,
}

export const BASIC_TAX_ACCOUNT_IDS = [
  TaxAccountsNumbers.eigene,
  TaxAccountsNumbers['19%'],
  TaxAccountsNumbers['7%'],
];

export const TAX_ACCOUNT_IDS = [
  ...BASIC_TAX_ACCOUNT_IDS,
  1402,
  1404,
  1407,
  1419,
  1413,
  1412,
  3837,
  3804,
  3802,
  3835,
  3808,
  3807,
];

export const DEFAULT_TAX_ACCOUNT_GROUPS = [
  {
    id: TaxAccountsNumbers.eigene,
    value: null,
    label: 'eigene',
    type: TaxAccountType.default,
  },
  {
    id: TaxAccountsNumbers['19%'],
    value: 0.19,
    label: '19%',
    type: TaxAccountType.default,
  },
  {
    id: TaxAccountsNumbers['7%'],
    value: 0.07,
    label: '7%',
    type: TaxAccountType.default,
  },
] as TaxAccountGroup[];

export const REVERSE_CHARGE_TAX_ACCOUNT_GROUPS = [
  {
    value: 0.19,
    label: 'RC 19%',
    id: TaxAccountType.RC19,
    type: TaxAccountType.RC19,
  },
  {
    value: 0.19,
    label: 'IG Erw 19%',
    id: TaxAccountType.IG19,
    type: TaxAccountType.IG19,
  },
  {
    value: 0.07,
    label: 'IG Erw 7%',
    id: TaxAccountType.IG7,
    type: TaxAccountType.IG7,
  },
];

export const REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS = {
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.RC19}`]: {
    creditAccountNumber: 1407,
    debitAccountNumber: 3837,
  },
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.IG19}`]: {
    creditAccountNumber: 1404,
    debitAccountNumber: 3804,
  },
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.IG7}`]: {
    creditAccountNumber: 1402,
    debitAccountNumber: 3802,
  },
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.RC19}`]: {
    creditAccountNumber: 1419,
    debitAccountNumber: 3835,
  },
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.IG19}`]: {
    creditAccountNumber: 1413,
    debitAccountNumber: 3808,
  },
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.IG7}`]: {
    creditAccountNumber: 1412,
    debitAccountNumber: 3807,
  },
};

export const TAX_VALUE_MAP = {
  [`${NodeTypeIds.RefPerson}@${TaxAccountType.RC19}`]: 'RC_19',
  [`${NodeTypeIds.RefPerson}@${TaxAccountType.IG19}`]: 'IG_ERW_19',
  [`${NodeTypeIds.RefPerson}@${TaxAccountType.IG7}`]: 'IG_ERW_7',
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.RC19}`]: 'RC_19',
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.IG19}`]: 'IG_ERW_19',
  [`${NodeTypeIds.RefEstate}@${TaxAccountType.IG7}`]: 'IG_ERW_7',
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.RC19}`]: 'RC_19',
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.IG19}`]: 'IG_ERW_19',
  [`${NodeTypeIds.RefEnterprise}@${TaxAccountType.IG7}`]: 'IG_ERW_7',
  [TaxAccountsNumbers['19%']]: 'STANDARD_19',
  [TaxAccountsNumbers['7%']]: 'STANDARD_7',
  [TaxAccountsNumbers.eigene]: 'CUSTOM',
};
