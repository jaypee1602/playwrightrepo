import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalEntriesGridComponent } from './journalEntries-grid.component';
import { MatIconModule, MatInputModule, MatTableModule, MatCardModule } from '@angular/material';
import { PositionsGridComponent } from '../positions-grid/positions-grid.component';

describe('JournalEntriesGridComponent', () => {
  let component: JournalEntriesGridComponent;
  let fixture: ComponentFixture<JournalEntriesGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [JournalEntriesGridComponent, PositionsGridComponent],
      imports: [
        MatTableModule,
        MatInputModule,
        MatIconModule,
        MatCardModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JournalEntriesGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
