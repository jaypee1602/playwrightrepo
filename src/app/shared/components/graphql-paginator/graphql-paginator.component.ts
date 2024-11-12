import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PageChangeEmit, PageInfo, PageType } from '@app/shared/grapql/graphql-types';

@Component({
  selector: 'do-graphql-paginator',
  templateUrl: './graphql-paginator.component.html',
  styleUrls: ['./graphql-paginator.component.scss'],
})
export class GraphqlPaginatorComponent {
  @Input() pageInfo: PageInfo;

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  nextPage(selectJournalEntry = false): void {
    this.pageChange.emit({
      cursor: this.pageInfo?.endCursor,
      pageType: PageType.Next,
      selectJournalEntry,
    });
  }

  previousPage(selectJournalEntry = false): void {
    this.pageChange.emit({
      cursor: this.pageInfo?.startCursor,
      pageType: PageType.Previous,
      selectJournalEntry,
    });
  }
}
