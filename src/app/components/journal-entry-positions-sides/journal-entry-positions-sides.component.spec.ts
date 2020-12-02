import { TranslateModule } from '@ngx-translate/core';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';

import { JournalEntryPositionsSidesComponent } from './journal-entry-positions-sides.component';
import { JournalEntryPositionsSidesModule } from './journal-entry-positions-sides.module';

import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

registerLocaleData(localeDe);

describe('JournalEntryPositionsSidesComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntryPositionsSidesComponent,
    imports: [
      JournalEntryPositionsSidesModule,
      TranslateModule.forRoot(),
    ],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntryPositionsSidesComponent>;

  beforeEach(() => spectator = createComponent({
  }));

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });

});
