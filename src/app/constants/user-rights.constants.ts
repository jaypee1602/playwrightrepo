import {UserRefObjPermissionsEnum} from '@app/core/models';

export const USER_UPLOAD_PERMISSIONS_LIST = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT
];

export const RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY
];

export const RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY
];

export const RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY
];

export const RIGHTS_FOR_APPROVE_PAYMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY
];

export const RIGHTS_FOR_PAY = [
  UserRefObjPermissionsEnum.INFO_UNIT_PAY
];

export const USER_ADMIN = 'ROLE_USER_ADMIN';
