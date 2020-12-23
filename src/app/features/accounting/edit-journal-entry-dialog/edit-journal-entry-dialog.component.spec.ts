import { SharedTestModule } from './../../../shared/shared.module';
import { EditJournalEntryDialogComponent } from './edit-journal-entry-dialog.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import {EditJournalEntryDialogModule} from './edit-journal-entry-dialog.module';
import { TranslateModule } from '@ngx-translate/core';

registerLocaleData(localeDe);

describe('EditJournalEntryDialogComponent', () => {
  const createComponent = createComponentFactory({
    component: EditJournalEntryDialogComponent,
    imports: [
      EditJournalEntryDialogModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ],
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
