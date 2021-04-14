import { InfoUnitStatus } from '@app/core/models';

export const LESS_PRE_ASCERTAINED_HAS_PARTNER_ID = 149;
export const LESS_PAID_STATUS_ID = 599;

export const STATUSES_LIST = [
  { id: LESS_PRE_ASCERTAINED_HAS_PARTNER_ID, name: 'status_00' },
  { id: InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER, name: 'status_01' },
  { id: InfoUnitStatus.ASCERTAINED, name: 'status_02' },
  { id: LESS_PAID_STATUS_ID, name: 'status_03' },
  { id: InfoUnitStatus.PAID, name: 'status_04' },
];

export enum TaskStatus {
  preAscertainment = 'preAscertainment',
  ascertainment = 'ascertainment',
  toBeApproved = 'toBeApproved',
}
