import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { JournalEntriesApiService } from './journal-entries.api.service';

describe('JournalEntriesApiService', () => {
  let service: JournalEntriesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [LocalStoreService],
    });
    service = TestBed.inject(JournalEntriesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
