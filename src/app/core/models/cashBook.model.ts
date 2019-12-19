export interface CashBook {
  accountType: string;
  id: number;
  uuid: string;
  created: string;
  updated: string;
  name: string;
  currency: string;
  refObjectId: number;
}

export function generateMockCashBooks(): CashBook[] {
  return [
    {
      accountType: 'cashBook',
      id: 2566,
      uuid: '39d47b6f-f32e-48a9-aa4d-b6b54d272613',
      created: '2019-11-20T12:16:45Z',
      updated: '2019-11-20T12:18:26Z',
      name: 'cashBook1',
      currency: 'EUR',
      refObjectId: 12
    },
    {
      accountType: 'cashBook',
      id: 2567,
      uuid: '239264ec-920b-488d-9afa-3fb98bcb6061',
      created: '2019-11-20T12:18:11Z',
      updated: '2019-11-20T12:19:26Z',
      name: 'cashBook2',
      currency: 'EUR',
      refObjectId: 12
    }
  ];
}

export function generateMockCashBook(): CashBook {
  return {
    accountType: 'cashBook',
    id: 2568,
    uuid: '5053ddab-bebb-4170-aa18-a54fab677f6c',
    created: '2019-11-20T12:20:45Z',
    updated: null,
    name: 'cashBook3',
    currency: 'EUR',
    refObjectId: 12
  };
}
