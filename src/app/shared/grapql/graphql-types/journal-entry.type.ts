import { JournalEntry } from '@app/shared/models';
import { PageInfo } from '@app/shared/grapql/graphql-types/index';

/**
 * @deprecated The method should not be used
 */
export interface JournalEntryConnection {
  edges: {
    cursor: string;
    node: JournalEntry;
  }[];
  pageInfo: PageInfo;
}
