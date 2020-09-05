import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import { JournalEntryPositionsListComponent } from './journal-entry-positions-list.component';
import { JournalEntryPositionsListModule } from './journal-entry-positions-list.module';

import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

registerLocaleData(localeDe);

describe('JournalEntryPositionsListComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntryPositionsListComponent,
    imports: [JournalEntryPositionsListModule],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntryPositionsListComponent>;

  beforeEach(() => spectator = createComponent({
  }));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

});
