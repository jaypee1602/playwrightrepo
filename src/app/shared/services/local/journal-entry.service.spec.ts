import { TestBed } from '@angular/core/testing';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { JournalEntryService } from './journal-entry.service';

describe('Service: JournalEntryService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JournalEntryService, provideHttpClient(), provideHttpClientTesting()],
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
    });
  });

  it('should be created', () => {
    const service: JournalEntryService = TestBed.inject(JournalEntryService);
    expect(service).toBeTruthy();
  });
});
