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
  paymentAccountType?: string;
  permissions: string[];
}

export enum UserRefObjPermissionsEnum {
  ADMINISTRATION = 'ADMINISTRATION',
  INFO_UNIT_PRE_ASCERTAINMENT = 'INFO_UNIT_PRE_ASCERTAINMENT',
  INFO_UNIT_ASCERTAINMENT = 'INFO_UNIT_ASCERTAINMENT',
  INFO_UNIT_VALIDATE = 'INFO_UNIT_VALIDATE',
  INFO_UNIT_APPROVE_PAYMENT = 'INFO_UNIT_APPROVE_PAYMENT',
  INFO_UNIT_PAY = 'INFO_UNIT_PAY',
  INFO_UNIT_REVIEW = 'INFO_UNIT_REVIEW',
  INFO_UNIT_EXPORT = 'INFO_UNIT_EXPORT',
  INCOMING_INVOICE_PRE_ASCERTAINMENT = 'INCOMING_INVOICE_PRE_ASCERTAINMENT',
  INCOMING_INVOICE_ASCERTAINMENT = 'INCOMING_INVOICE_ASCERTAINMENT',
  INCOMING_INVOICE_VALIDATE = 'INCOMING_INVOICE_VALIDATE',
  INCOMING_INVOICE_APPROVE_PAYMENT = 'INCOMING_INVOICE_APPROVE_PAYMENT',
  INCOMING_INVOICE_PAY = 'INCOMING_INVOICE_PAY',
  CONTRACT_PRE_ASCERTAINMENT = 'CONTRACT_PRE_ASCERTAINMENT',
  CONTRACT_ASCERTAINMENT = 'CONTRACT_ASCERTAINMENT',
  CONTRACT_VALIDATE = 'CONTRACT_VALIDATE',
  CONTRACT_APPROVE_PAYMENT = 'CONTRACT_APPROVE_PAYMENT',
  CONTRACT_PAY = 'CONTRACT_PAY',
  IMPORTANT_DOCUMENT_PRE_ASCERTAINMENT = 'IMPORTANT_DOCUMENT_PRE_ASCERTAINMENT',
  OUTGOING_INVOICE_PRE_ASCERTAINMENT = 'OUTGOING_INVOICE_PRE_ASCERTAINMENT',
  OUTGOING_INVOICE_ASCERTAINMENT = 'OUTGOING_INVOICE_ASCERTAINMENT',
  OUTGOING_INVOICE_VALIDATE = 'OUTGOING_INVOICE_VALIDATE',
  OUTGOING_INVOICE_APPROVE_PAYMENT = 'OUTGOING_INVOICE_APPROVE_PAYMENT',
}

export enum UserPermissionsEnum {
  READ = 'READ',
  WRITE = 'WRITE',
  CREATE = 'CREATE',
  DELETE = 'DELETE',
  ADMINISTRATION = 'ADMINISTRATION',
}

export enum UserRole {
  READ = 'READ',
  USER_ADMIN = 'USER_ADMIN',
  REFOBJECT_ADMIN = 'REFOBJECT_ADMIN',
  WORKSPACE_ADMIN = 'WORKSPACE_ADMIN',
}

export function generateMockUserRights(): UserRights {
  return {
    refObjectRights: [
      {
        refObjectId: 10,
        permissions: [],
      },
    ],
    paymentAccountRights: [
      {
        paymentAccountId: 1287,
        paymentAccountType: null,
        permissions: [],
      },
      {
        paymentAccountId: 2565,
        paymentAccountType: null,
        permissions: [],
      },
    ],
    roles: ['WORKSPACE_ADMIN', 'WORKSPACE_ADMIN'],
    userId: 8,
  };
}

export function generateMockUsersRights(): UserRights[] {
  return [
    {
      refObjectRights: [
        {
          refObjectId: 10,
          permissions: [],
        },
      ],
      paymentAccountRights: [
        {
          paymentAccountId: 1287,
          paymentAccountType: null,
          permissions: [],
        },
        {
          paymentAccountId: 2565,
          paymentAccountType: null,
          permissions: [],
        },
      ],
      roles: ['WORKSPACE_ADMIN', 'WORKSPACE_ADMIN'],
      userId: 8,
    },
  ];
}
