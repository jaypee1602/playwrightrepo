import { TranslateModule } from '@ngx-translate/core';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';

import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import {JournalEntryEditableModule} from './journal-entry-editable.module';

describe('JournalEntryEditableComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntryEditableComponent,
    imports: [
      JournalEntryEditableModule,
      TranslateModule.forRoot()
    ],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntryEditableComponent>;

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
