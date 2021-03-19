import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalEntriesExportContainersGridComponent } from './journal-entries-export-containers-grid.component';
import { JournalEntriesGridModule } from '../../journal-entries-grid/journalEntries-grid.component.module';

describe('JournalEntriesExportContainersGridComponent', () => {
  let component: JournalEntriesExportContainersGridComponent;
  let fixture: ComponentFixture<JournalEntriesExportContainersGridComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        imports: [
          JournalEntriesGridModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
        ],
        declarations: [JournalEntriesExportContainersGridComponent],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(
      JournalEntriesExportContainersGridComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
