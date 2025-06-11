import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { DocumentAssignGridComponent } from './document-assign-grid.component';
import { HttpClientModule } from '@angular/common/http';
import { ApolloTestingModule } from 'apollo-angular/testing';

describe('TransactionAssignsGridComponent', () => {
  const createComponent = createComponentFactory({
    component: DocumentAssignGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      HttpClientModule,
      ApolloTestingModule,
      TranslateModule.forRoot(),
      JournalEntriesGridModule,
    ],
  });

  let spectator: Spectator<DocumentAssignGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
