import { RouterModule } from '@angular/router';

import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';

import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { JournalEntriesExportComponent } from './journal-entries-export.component';
import { JournalEntriesExportModule } from './journal-entries-export.module';

describe('JournalEntriesExportComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntriesExportComponent,
    imports: [
      JournalEntriesExportModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      RouterModule.forRoot([]),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    providers: [provideHttpClient(), provideHttpClientTesting()],
    declareComponent: false,
  });

  let spectator: Spectator<JournalEntriesExportComponent>;

  beforeEach(() => {
    spectator = createComponent({
      props: {},
    });
  });

  it('should create the app', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
