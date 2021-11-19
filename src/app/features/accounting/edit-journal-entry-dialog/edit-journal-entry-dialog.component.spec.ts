import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { EditJournalEntryDialogModule } from './edit-journal-entry-dialog.module';
import { EditJournalEntryDialogComponent } from './edit-journal-entry-dialog.component';

describe('EditJournalEntryDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: EditJournalEntryDialogComponent,
    imports: [EditJournalEntryDialogModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
    declareComponent: false,
  });

  let spectator: Spectator<EditJournalEntryDialogComponent>;

  beforeEach(() => {
    spectator = createComponent({});
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
