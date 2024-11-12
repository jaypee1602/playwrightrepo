import { JournalEntry } from '@app/shared/models';
import { PageInfo } from '@app/shared/grapql/index';

export interface JournalEntryConnection {
  edges: {
    cursor: string;
    node: JournalEntry;
  }[];
  pageInfo: PageInfo;
}
