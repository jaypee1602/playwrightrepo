export interface Category {
  name?: string;
  subCategories?: Category[];
  label?: string; // this field added for displaying name on German
}

export enum Categories {
  INCOMING_INVOICE = 'INCOMING_INVOICE',
  OUTGOING_INVOICE = 'OUTGOING_INVOICE',
  CREDIT_CONTRACT = 'CREDIT_CONTRACT',
  DEBIT_CONTRACT = 'DEBIT_CONTRACT',
}

export function generateMockCategories(): Category[] {
  return [
    {
      name: 'INCOMING_INVOICE',
      subCategories: [],
    },
    {
      name: 'OUTGOING_INVOICE',
      subCategories: [],
    },
    {
      name: 'CREDIT_CONTRACT',
      subCategories: [
        {
          name: 'LEASE_CONTRACT',
          subCategories: [],
        },
        {
          name: 'SERVICE_CONTRACT',
          subCategories: [],
        },
        {
          name: 'PURCHASE_CONTRACT',
          subCategories: [],
        },
      ],
    },
  ];
}
