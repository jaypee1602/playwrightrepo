import { TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntryService } from './journal-entry.service';

describe('Service: JournalEntryService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JournalEntryService],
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
    const service: JournalEntryService = TestBed.inject(JournalEntryService);
    expect(service).toBeTruthy();
  });
});
