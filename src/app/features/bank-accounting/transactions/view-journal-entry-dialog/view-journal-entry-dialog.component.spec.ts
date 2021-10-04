import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ViewJournalEntryDialogComponent } from './view-journal-entry-dialog.component';

describe('ViewJournalEntryDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: ViewJournalEntryDialogComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), JournalEntriesGridModule],
    declarations: [ViewJournalEntryDialogComponent],
    providers: [{ provide: MAT_DIALOG_DATA, useValue: {} }],
  });

  let spectator: Spectator<ViewJournalEntryDialogComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
