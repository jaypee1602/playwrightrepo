import { PageInfo } from '@app/shared/grapql/graphql-types/graphql-paginator.model';
import { JournalEntry } from '@app/shared/models';

export interface JournalEntryConnection {
  edges: {
    cursor: string;
    node: JournalEntry;
  }[];
  pageInfo: PageInfo;
}
