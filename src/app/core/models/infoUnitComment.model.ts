export interface InformationUnitComment {
  id: number;
  comment: string;
  userId: number;
  uuid: string;
  created: string;
  updated: string;
}

export function generateMockComments(): InformationUnitComment[] {
  return [
    {
      comment: 'test',
      userId: 101,
      id: 105,
      uuid: 'aabdbb60-c64a-48ab-a78a-c74c0b925698',
      created: '2019-10-28T10:35:38Z',
      updated: null,
    },
    {
      comment: 'test',
      userId: 136,
      id: 141,
      uuid: 'e8daf066-771d-4cea-8f32-91e623b91c30',
      created: '2019-10-28T10:35:40Z',
      updated: null,
    },
  ];
}

export function generateMockComment(): InformationUnitComment {
  return {
    comment: 'test',
    userId: 101,
    id: 105,
    uuid: 'aabdbb60-c64a-48ab-a78a-c74c0b925698',
    created: '2019-10-28T10:35:38Z',
    updated: null,
  };
}
