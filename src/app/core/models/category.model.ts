export interface Category {
  name?: string;
  subCategories?: Category[];
  label?: string;
}

export function generateMockCategories(): Category[] {
  return [
    {
      name: 'INCOMING_INVOICE',
      subCategories: []
    }, {
      name: 'OUTGOING_INVOICE',
      subCategories: []
    }, {
      name: 'CONTRACT',
      subCategories: [{
        name: 'LEASE_CONTRACT',
        subCategories: []
      }, {
        name: 'SERVICE_CONTRACT',
        subCategories: []
      }, {
        name: 'PURCHASE_CONTRACT',
        subCategories: []
      }]
    }
  ];
}
