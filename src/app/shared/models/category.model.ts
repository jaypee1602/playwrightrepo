export interface Category {
  name?: string;
  subCategories?: Category[];
  label?: string; // this field added for displaying name on different languages
  subLabel?: string;
}

export enum Categories {
  UPLOADED = 'UPLOADED',
  INCOMING_INVOICE = 'INCOMING_INVOICE',
  OUTGOING_INVOICE = 'OUTGOING_INVOICE',
  COST_CONTRACT = 'COST_CONTRACT',
  REVENUE_CONTRACT = 'REVENUE_CONTRACT',
  IMPORTANT_DOCUMENT = 'IMPORTANT_DOCUMENT',
}
export enum CategoriesToTranslate {
  INCOMING_INVOICE = 'categoriesLabels.INCOMING_INVOICE',
  OUTGOING_INVOICE = 'categoriesLabels.OUTGOING_INVOICE',
  COST_CONTRACT = 'categoriesLabels.COST_CONTRACT',
  REVENUE_CONTRACT = 'categoriesLabels.REVENUE_CONTRACT',
  IMPORTANT_DOCUMENT = 'categoriesLabels.IMPORTANT_DOCUMENT',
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
      subLabel: '',
    },
    {
      label: 'categoriesLabels.OUTGOING_INVOICE',
      name: 'OUTGOING_INVOICE',
      subCategories: [],
      subLabel: '',
    },
    {
      label: 'categoriesLabels.IMPORTANT_DOCUMENT',
      name: 'IMPORTANT_DOCUMENT',
      subCategories: [],
      subLabel: '',
    },
    {
      label: 'categoriesLabels.COST_CONTRACT',
      name: 'COST_CONTRACT',
      subCategories: [
        {
          label: 'categoriesLabels.LEASE_CONTRACT',
          name: 'LEASE_CONTRACT',
          subCategories: [],
          subLabel: '',
        },
        {
          label: 'categoriesLabels.SERVICE_CONTRACT',
          name: 'SERVICE_CONTRACT',
          subCategories: [],
          subLabel: '',
        },
        {
          label: 'categoriesLabels.PURCHASE_CONTRACT',
          name: 'PURCHASE_CONTRACT',
          subCategories: [],
          subLabel: '',
        },
      ],
    },
  ];
}
