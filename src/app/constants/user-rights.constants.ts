import { UserRefObjPermissionsEnum } from '@app/core/models';

export const RIGHTS_FOR_FILE_UPLOAD = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
];

export const USER_ADMIN = 'USER_ADMIN';

// TODO: check if its correct name
export const REFOBJECT_ADMIN = 'REFOBJECT_ADMIN';

// Specific permissions for reference objects
export const RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY,
];

export const RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY,
];

export const RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY,
];

export const RIGHTS_FOR_APPROVE_PAYMENT = [
  UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INFO_UNIT_PAY,
];

export const RIGHTS_FOR_PAY = [UserRefObjPermissionsEnum.INFO_UNIT_PAY];

// Specific permission settings for a categories applied to reference object
export const INCOMING_INVOICE_RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY,
];

export const INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY,
];

export const INCOMING_INVOICE_RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY,
];

export const INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY,
];

export const INCOMING_INVOICE_RIGHTS_FOR_PAY = [
  UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY,
];

export const CONTRACT_RIGHTS_FOR_PRE_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.CONTRACT_PRE_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.CONTRACT_PAY,
];

export const CONTRACT_RIGHTS_FOR_ASCERTAINMENT = [
  UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT,
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.CONTRACT_PAY,
];

export const CONTRACT_RIGHTS_FOR_VALIDATE = [
  UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.CONTRACT_PAY,
];

export const CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT = [
  UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
  UserRefObjPermissionsEnum.CONTRACT_PAY,
];

export const CONTRACT_RIGHTS_FOR_PAY = [UserRefObjPermissionsEnum.CONTRACT_PAY];

export const CATEGORIES_RIGHTS = [
  ...INCOMING_INVOICE_RIGHTS_FOR_PRE_ASCERTAINMENT,
  ...CONTRACT_RIGHTS_FOR_PRE_ASCERTAINMENT,
];
