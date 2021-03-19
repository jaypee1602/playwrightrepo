import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalEntriesExportReviewGridComponent } from './journal-entries-export-review-grid.component';
import { JournalEntriesGridModule } from '../../journal-entries-grid/journalEntries-grid.component.module';

describe('JournalEntriesExportReviewGridComponent', () => {
  let component: JournalEntriesExportReviewGridComponent;
  let fixture: ComponentFixture<JournalEntriesExportReviewGridComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        imports: [
          JournalEntriesGridModule,
          RouterModule.forRoot([]),
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
        ],
        declarations: [JournalEntriesExportReviewGridComponent],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(JournalEntriesExportReviewGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
