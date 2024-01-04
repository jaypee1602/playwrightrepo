export interface Category {
  name?: string;
  subCategories?: Category[];
  label?: string; // this field added for displaying name on different languages
}

export enum Categories {
  INCOMING_INVOICE = 'INCOMING_INVOICE',
  OUTGOING_INVOICE = 'OUTGOING_INVOICE',
  CREDIT_CONTRACT = 'CREDIT_CONTRACT',
  DEBIT_CONTRACT = 'DEBIT_CONTRACT',
  IMPORTANT_DOCUMENT = 'IMPORTANT_DOCUMENT',
}

export enum CategoriesCount {
  INCOMING_INVOICE = 'incomingInvoices',
  OUTGOING_INVOICE = 'outgoingInvoices',
  CREDIT_CONTRACT = 'creditContracts',
  DEBIT_CONTRACT = 'debitContracts',
  IMPORTANT_DOCUMENT = 'importantDocuments',
  ALL_CATEGORIES = 'total',
}

export const ALL_CATEGORIES_NAME = 'ALL_CATEGORIES';

export function generateMockCategories(): Category[] {
  return [
    {
      label: 'categoriesLabels.INCOMING_INVOICE',
      name: 'INCOMING_INVOICE',
      subCategories: [],
    },
    {
      label: 'categoriesLabels.OUTGOING_INVOICE',
      name: 'OUTGOING_INVOICE',
      subCategories: [],
    },
    {
      label: 'categoriesLabels.IMPORTANT_DOCUMENT',
      name: 'IMPORTANT_DOCUMENT',
      subCategories: [],
    },
    {
      label: 'categoriesLabels.CREDIT_CONTRACT',
      name: 'CREDIT_CONTRACT',
      subCategories: [
        {
          label: 'categoriesLabels.LEASE_CONTRACT',
          name: 'LEASE_CONTRACT',
          subCategories: [],
        },
        {
          label: 'categoriesLabels.SERVICE_CONTRACT',
          name: 'SERVICE_CONTRACT',
          subCategories: [],
        },
        {
          label: 'categoriesLabels.PURCHASE_CONTRACT',
          name: 'PURCHASE_CONTRACT',
          subCategories: [],
        },
      ],
    },
  ];
}
