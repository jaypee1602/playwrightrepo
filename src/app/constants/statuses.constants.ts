import { InfoUnitStatus } from '@app/core/models';

export const LESS_PAID_STATUS_ID = 599;

export const STATUSES_LIST = [
  { id: InfoUnitStatus.UPLOADED, name: 'status_00' },
  { id: InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER, name: 'status_01' },
  { id: InfoUnitStatus.ASCERTAINED, name: 'status_02' },
  { id: LESS_PAID_STATUS_ID, name: 'status_03' },
  { id: InfoUnitStatus.PAID, name: 'status_04' },
];

export enum TASK_STATUSES {
  preAscertainment = 'preAscertainment',
  ascertainment = 'ascertainment',
  toBeApproved = 'toBeApproved',
}
