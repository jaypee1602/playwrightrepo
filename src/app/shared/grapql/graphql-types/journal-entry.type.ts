import { JournalEntry } from '@app/shared/models';
import { PageInfo } from '@app/shared/grapql/graphql-types/index';

export interface JournalEntryConnection {
  edges: {
    cursor: string;
    node: JournalEntry;
  }[];
  pageInfo: PageInfo;
}
