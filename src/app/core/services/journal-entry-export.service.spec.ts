/* tslint:disable:no-unused-variable */

import { TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntryExportService } from './journal-entry-export.service';

describe('Service: JournalEntryExport', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JournalEntryExportService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
      ],
    });
  });

  it('should be created', () => {
    const service: JournalEntryExportService = TestBed.inject(
      JournalEntryExportService,
    );
    expect(service).toBeTruthy();
  });
});
