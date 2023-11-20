import { UserPermissionsEnum, UserRefObjPermissionsEnum } from '@app/shared/models';

export const RIGHTS_FOR_FILE_UPLOAD = [UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT];

export const REF_OBJECT_PERMISSIONS_LIST = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
];

// Specific permissions for reference objects
export const RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
];

export const RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
];

export const RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
];

export const RIGHTS_FOR_APPROVE_PAYMENT = [UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT];

// Specific permission settings for a categories applied to reference object
export const INCOMING_INVOICE_RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
];

export const INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
];

export const INCOMING_INVOICE_RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
];

export const INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
];

export const CONTRACT_RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.CONTRACT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
];

export const CONTRACT_RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
];

export const CONTRACT_RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
];

export const CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT = [UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT];

export const CATEGORIES_RIGHTS = [
  ...INCOMING_INVOICE_RIGHTS_FOR_PRE_ASCERTAINMENT,
  ...CONTRACT_RIGHTS_FOR_PRE_ASCERTAINMENT,
];

export const USER_RIGHTS = [
  UserPermissionsEnum.READ,
  UserPermissionsEnum.WRITE,
  UserPermissionsEnum.CREATE,
  UserPermissionsEnum.DELETE,
];
