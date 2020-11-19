/* tslint:disable:no-unused-variable */

import { TestBed } from '@angular/core/testing';
import { JournalEntryExportService } from './journal-entry-export.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('Service: JournalEntryExport', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JournalEntryExportService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ]
    });
  });

  it('should be created', () => {
    const service: JournalEntryExportService = TestBed.get(JournalEntryExportService);
    expect(service).toBeTruthy();
  });
});
