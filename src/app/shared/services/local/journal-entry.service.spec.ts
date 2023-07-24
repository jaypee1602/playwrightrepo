import { TestBed } from '@angular/core/testing';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntryService } from './journal-entry.service';

describe('Service: JournalEntryService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JournalEntryService],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    });
  });

  it('should be created', () => {
    const service: JournalEntryService = TestBed.inject(JournalEntryService);
    expect(service).toBeTruthy();
  });
});
