import { NodeTypeIds } from '@app/core/models';

export enum TaxAccountsNumbers {
  eigene = 1400,
  '19%' = 1406,
  '7%' = 1401,
}

export const TAX_ACCOUNT_IDS = [
  1400,
  1401,
  1402,
  1404,
  1406,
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

export const DEFAULT_TAX_ACCOUNTS_MAP = {
  1400: {
    value: null,
    label: 'eigene',
  },
  1406: {
    value: 0.19,
    label: '19%',
  },
  1401: {
    value: 0.07,
    label: '7%',
  },
};

const RC19_ID = '_RC19';
const IG19_ID = '_IG19';
const IG7_ID = '_IG7';

export const REVERSE_CHARGE_TAXES = [
  {
    value: 0.19,
    label: 'RC 19%',
    id: RC19_ID,
  },
  {
    value: 0.19,
    label: 'IG Erw 19%',
    id: IG19_ID,
  },
  {
    value: 0.07,
    label: 'IG Erw 7%',
    id: IG7_ID,
  },
];

export const REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS = {
  [NodeTypeIds.RefEnterprise + RC19_ID]: {
    creditAccountNumber: 1407,
    debitAccountNumber: 3837,
  },
  [NodeTypeIds.RefEnterprise + IG19_ID]: {
    creditAccountNumber: 1404,
    debitAccountNumber: 3804,
  },
  [NodeTypeIds.RefEnterprise + IG7_ID]: {
    creditAccountNumber: 1402,
    debitAccountNumber: 3802,
  },
  [NodeTypeIds.RefEstate + RC19_ID]: {
    creditAccountNumber: 1419,
    debitAccountNumber: 3835,
  },
  [NodeTypeIds.RefEstate + IG19_ID]: {
    creditAccountNumber: 1413,
    debitAccountNumber: 3808,
  },
  [NodeTypeIds.RefEstate + IG7_ID]: {
    creditAccountNumber: 1412,
    debitAccountNumber: 3807,
  },
};
