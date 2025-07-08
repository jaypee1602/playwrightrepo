/**
 * @deprecated The method should not be used
 */
export interface UpsertOrgUnitSharesInput {
  childId: string;
  parents: UpsertOrgUnitSharesParentsInput[];
}

/**
 * @deprecated The method should not be used
 */
export interface UpsertOrgUnitSharesParentsInput {
  parentId: string;
  childId: string;
  share: number;
}

/**
 * @deprecated The method should not be used
 */
export interface OrgUnitShares {
  id: string;
  parentId: string;
  childId: string;
  share: number;
}
