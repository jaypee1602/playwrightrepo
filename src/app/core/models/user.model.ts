import { UserSettings } from '@app/core/models/userSettings.model';

export interface User {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  enabled: boolean;
  processingInformationUnitIds: number[];
  keycloakId: string;
  userSettings: UserSettings;
}

export function generateMockUsers(): User[] {
  return [
    {
      id: 1,
      uuid: '12c3eec0-1f12-4e20-8063-a10600f7aee8',
      created: '2019-10-28',
      updated: null,
      username: '1',
      firstName: 'firstName',
      lastName: 'lastName',
      email: '1@gmail.com',
      enabled: false,
      processingInformationUnitIds: [],
      userSettings: null,
      keycloakId: '1',
    },
    {
      id: 2,
      uuid: '2a45870d-6918-4db4-8dd5-7ee10433dcff',
      created: '2019-10-28',
      updated: null,
      username: '2',
      firstName: 'firstName2',
      lastName: 'lastName2',
      email: '2@gmail.com',
      enabled: false,
      processingInformationUnitIds: [],
      userSettings: null,
      keycloakId: '2',
    },
  ];
}

export function generateMockUser(): User {
  return {
    id: 1,
    uuid: '12c3eec0-1f12-4e20-8063-a10600f7aee8',
    created: '2019-10-28',
    updated: null,
    username: '3',
    firstName: 'firstName',
    lastName: 'lastName',
    email: '3@gmail.com',
    enabled: false,
    processingInformationUnitIds: [],
    userSettings: null,
    keycloakId: '3',
  };
}
