import { EditJournalEntryDialogComponent } from './edit-journal-entry-dialog.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import {EditJournalEntryDialogModule} from './edit-journal-entry-dialog.module';

registerLocaleData(localeDe);

describe('ManualBookingFormComponent', () => {
  const createComponent = createComponentFactory({
    component: EditJournalEntryDialogComponent,
    imports: [EditJournalEntryDialogModule],
    declareComponent: false,
  });

  let spectator: Spectator<EditJournalEntryDialogComponent>;

  beforeEach(() => spectator = createComponent({
    props: {
      isTesting: true
    }
  }));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

});
