export interface UpsertOrgUnitSharesInput {
  childId: string;
  parents: UpsertOrgUnitSharesParentsInput[];
}

export interface UpsertOrgUnitSharesParentsInput {
  parentId: string;
  childId: string;
  share: number;
}

export interface OrgUnitShares {
  id: string;
  parentId: string;
  childId: string;
  share: number;
}
