import {Position} from './position.model';

export interface JournalEntry {
  currency: string;
  debitPositions: Position[];
  creditPositions: Position[];
  recurring?: boolean;
  recurringStartDate?: string;
  recurringEndDate?: string;
  everyNRecurringUnit?: number;
  recurringUnit?: string;
  bookingDate?: string;
  uuid?: string;
  id?: number;
  created?: string;
  updated?: string;
  refObjectId?: number;
  informationUnitId?: number;
}

export function generateMockJournalEntry(): JournalEntry {
  return {
    id: 275,
    uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
    created: '2019-10-28T10:37:04Z',
    updated: null,
    bookingDate: null,
    debitPositions: [{
      id: 276,
      uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      credit: false,
      account: {
        id: 274,
        uuid: 'a8ae5190-1987-476e-affa-d95ab4ba4c62',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        name: 'test3',
        accountNumber: 1600,
        aliasName: null,
        aliasAccountNumber: null,
        automatic: null,
        upvAccount: null,
        upvAlias: null,
        balanceSheetItem: {
          name: 'FaLL',
          accounts: [],
          refObjectId: 269,
          id: 271,
          uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
          created: '2019-10-28T10:37:04Z',
          updated: null
        }
      },
      amount: 100,
      costCenter1: null,
      costCenter2: null,
      serviceDateStart: '2019-08-30',
      serviceDateEnd: null,
      bookingNote1: null,
      bookingNote2: null,
      value: -100
    }, {
      id: 277,
      uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      credit: false,
      account: {
        id: 273,
        uuid: 'e446c788-e47b-483a-a9e6-14082ed71551',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        name: 'test2',
        accountNumber: 2601,
        aliasName: null,
        aliasAccountNumber: null,
        automatic: null,
        upvAccount: null,
        upvAlias: null,
        balanceSheetItem: {
          name: 'FaLL',
          accounts: [],
          refObjectId: 269,
          id: 271,
          uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
          created: '2019-10-28T10:37:04Z',
          updated: null
        }
      },
      amount: 19,
      costCenter1: null,
      costCenter2: null,
      serviceDateStart: '2019-08-30',
      serviceDateEnd: null,
      bookingNote1: null,
      bookingNote2: null,
      value: -19
    }],
    creditPositions: [{
      id: 278,
      uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      credit: true,
      account: {
        id: 272,
        uuid: '242ff507-70ac-4d7c-9571-0a011926df2e',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        name: 'test1',
        accountNumber: 70001,
        aliasName: null,
        aliasAccountNumber: null,
        automatic: null,
        upvAccount: null,
        upvAlias: null,
        balanceSheetItem: {
          name: 'FaLL',
          accounts: [],
          refObjectId: 269,
          id: 271,
          uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
          created: '2019-10-28T10:37:04Z',
          updated: null
        }
      },
      amount: 119,
      costCenter1: null,
      costCenter2: null,
      serviceDateStart: '2019-08-30',
      serviceDateEnd: null,
      bookingNote1: null,
      bookingNote2: null,
      value: 119
    }],
    currency: 'EUR',
    refObjectId: 269,
    informationUnitId: 270
  };
}

export function generateMockJournalEntries(): JournalEntry[] {
  return [
    {
      id: 275,
      uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      bookingDate: null,
      debitPositions: [{
        id: 276,
        uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        account: {
          id: 274,
          uuid: 'a8ae5190-1987-476e-affa-d95ab4ba4c62',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test3',
          accountNumber: 1600,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 100,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: -100
      }, {
        id: 277,
        uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        account: {
          id: 273,
          uuid: 'e446c788-e47b-483a-a9e6-14082ed71551',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test2',
          accountNumber: 2601,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 19,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: -19
      }],
      creditPositions: [{
        id: 278,
        uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: true,
        account: {
          id: 272,
          uuid: '242ff507-70ac-4d7c-9571-0a011926df2e',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test1',
          accountNumber: 70001,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 119,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: 119
      }],
      currency: 'EUR',
      refObjectId: 269,
      informationUnitId: 270
    },
    {
      id: 276,
      uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      bookingDate: null,
      debitPositions: [{
        id: 276,
        uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        account: {
          id: 274,
          uuid: 'a8ae5190-1987-476e-affa-d95ab4ba4c62',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test3',
          accountNumber: 1600,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 100,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: -100
      }, {
        id: 277,
        uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        account: {
          id: 273,
          uuid: 'e446c788-e47b-483a-a9e6-14082ed71551',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test2',
          accountNumber: 2601,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 19,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: -19
      }],
      creditPositions: [{
        id: 278,
        uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: true,
        account: {
          id: 272,
          uuid: '242ff507-70ac-4d7c-9571-0a011926df2e',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          name: 'test1',
          accountNumber: 70001,
          aliasName: null,
          aliasAccountNumber: null,
          automatic: null,
          upvAccount: null,
          upvAlias: null,
          balanceSheetItem: {
            name: 'FaLL',
            accounts: [],
            refObjectId: 269,
            id: 271,
            uuid: '4da849f4-d8b1-4145-9aaa-076b0fc86520',
            created: '2019-10-28T10:37:04Z',
            updated: null
          }
        },
        amount: 119,
        costCenter1: null,
        costCenter2: null,
        serviceDateStart: '2019-08-30',
        serviceDateEnd: null,
        bookingNote1: null,
        bookingNote2: null,
        value: 119
      }],
      currency: 'EUR',
      refObjectId: 269,
      informationUnitId: 270
    }
  ];
}
