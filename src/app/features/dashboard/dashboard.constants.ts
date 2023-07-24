export const AMOUNT_WIN = 'WIN';
export const AMOUNT_COST = 'COST';
export const AMOUNT_REVENUE = 'REVENUE';
export const AMOUNTS = [AMOUNT_WIN, AMOUNT_COST, AMOUNT_REVENUE];

export type RefObjectAmountTypes =
  | typeof AMOUNT_WIN
  | typeof AMOUNT_COST
  | typeof AMOUNT_REVENUE
  | typeof AMOUNTS;
