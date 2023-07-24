import { TranslateModule } from '@ngx-translate/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { provideMockStore } from '@ngrx/store/testing';
import { JournalEntryEditableComponent } from './journal-entry-editable.component';

import { JournalEntryEditableModule } from './journal-entry-editable.module';

describe('JournalEntryEditableComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntryEditableComponent,
    imports: [JournalEntryEditableModule, TranslateModule.forRoot()],
    providers: [provideMockStore()],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntryEditableComponent>;

  beforeEach(() => {
    spectator = createComponent({});
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
