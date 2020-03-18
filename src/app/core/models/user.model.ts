import {UserRights} from '@app/core/models/userRights.model';

export interface User {
  id: number;
  uuid: string;
  username: string;
  email: string;
  enabled: boolean;
}

export function generateMockUsers(): User[] {
  return [
    {
      id: 1,
      uuid: '12c3eec0-1f12-4e20-8063-a10600f7aee8',
      username: '1',
      email: '1@gmail.com',
      enabled: false
    },
    {
      id: 2,
      uuid: '2a45870d-6918-4db4-8dd5-7ee10433dcff',
      username: '2',
      email: '2@gmail.com',
      enabled: false
    }
  ];
}

export function generateMockUserRights(): UserRights[] {
  return [
    {
      refObjectRights: [
        {
          refObjectId: 10,
          permissions: [
          ]
        }
      ],
      paymentAccountRights: [
        {
          paymentAccountId: 1287,
          permissions: []
        },
        {
          paymentAccountId: 2565,
          permissions: []
        }
      ],
      roles: [
        'WORKSPACE_ADMIN',
        'WORKSPACE_ADMIN'
      ],
      userId: 8
    }
  ];
}

export function generateMockUser(): User {
  return {
    id: 1,
    uuid: '12c3eec0-1f12-4e20-8063-a10600f7aee8',
    username: '3',
    email: '3@gmail.com',
    enabled: false
  };
}
