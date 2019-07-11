export interface FileData {
    id: number;
    workspaceId: number,
    informationUnitId: number,
    createdByUserId: number,
    contentType: string,
    source: string;
    originalFileName: string;
    [propName: string]: any;
}
