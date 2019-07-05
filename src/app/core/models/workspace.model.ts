export interface Workspace {
    id: string;
    uuid: string;
    name: string;
    userIds: number[];
    partnerIds: number[];
    informationUnitIds: number[];
    refObjectIds: number[];
    refRootId: number;
    fileIds: number[];
}
