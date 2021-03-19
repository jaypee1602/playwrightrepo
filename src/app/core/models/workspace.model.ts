export interface Workspace {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  name: string;
  finApiUserId: string;
  finApiUserMail: string;
  finApiUserPass: string;
  finApiUserToken: string;
  workspaceSettings?: WorkspaceSettings;
  userIds: number[];
  partnerIds: number[];
  informationUnitIds: number[];
  refObjectIds: number[];
  refRootId: number;
  fileIds: number[];
}

interface WorkspaceSettings {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  categoryPermissionSettingsList: CategoryPermissionSettingsList[];
}

interface CategoryPermissionSettingsList {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  category: string;
  refObjectId: number;
}

export function generateMockWorkspace(): Workspace {
  return {
    id: 1,
    uuid: '12c3eec0-1f12-4e20-8063-a10600f7aee8',
    created: '2019-12-13T03:59:37Z',
    updated: '2019-12-13T03:59:42Z',
    finApiUserId: '0f3df2fa-261d-416f-879e-121dd02ad289',
    finApiUserMail: 'test-deployment@do24.eu',
    finApiUserPass: '1b1186a6-5292-42f1-b5ba-b379f7262118',
    finApiUserToken:
      'NrEP1UlQpa2NINCwMapd1V53pyzS0rSY0SSridszgX3sTyEjMhSGao68YFhHMUx6U0c5eDzyij6fKuacP9z61Rm7Pdk2WWIKp3pvPtFyDnha5',
    name: 'Name',
    userIds: [1, 2],
    partnerIds: [3, 4],
    informationUnitIds: [1001, 1002],
    refObjectIds: [1003, 1004],
    refRootId: 1,
    fileIds: [1, 2],
  };
}
