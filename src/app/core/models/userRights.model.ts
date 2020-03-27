export interface UserRights {
  userId: number;
  refObjectRights?: RefObjectRight[];
  paymentAccountRights?: PaymentAccountRight[];
  roles?: string[];
}

interface RefObjectRight {
  refObjectId: number;
  permissions: UserRefObjPermissionsEnum[];
}

interface PaymentAccountRight {
  paymentAccountId: number;
  permissions: string[];
}

export enum UserRefObjPermissionsEnum {
  READ = 'READ',
  WRITE = 'WRITE',
  CREATE = 'CREATE',
  DELETE = 'DELETE',
  ADMINISTRATION = 'ADMINISTRATION',
  INFO_UNIT_PRE_ASCERTAINMENT = 'INFO_UNIT_PRE_ASCERTAINMENT',
  INFO_UNIT_ASCERTAINMENT = 'INFO_UNIT_ASCERTAINMENT',
  INFO_UNIT_VALIDATE = 'INFO_UNIT_VALIDATE',
  INFO_UNIT_APPROVE_PAYMENT = 'INFO_UNIT_APPROVE_PAYMENT',
  INFO_UNIT_PAY = 'INFO_UNIT_PAY',
  INFO_UNIT_REVIEW = 'INFO_UNIT_REVIEW',
  INFO_UNIT_EXPORT = 'INFO_UNIT_EXPORT',
}

export enum UserPermissionsEnum {
  READ = 'READ',
  WRITE = 'WRITE',
  CREATE = 'CREATE',
  DELETE = 'DELETE',
  ADMINISTRATION = 'ADMINISTRATION',
}
