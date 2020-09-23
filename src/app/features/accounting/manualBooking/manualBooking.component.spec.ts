import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ManualBookingComponent } from './manualBooking.component';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { MatChipsModule, MatInputModule, MatSelectModule, MatSnackBarModule } from '@angular/material';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';
import { JournalEntriesGridComponent } from './journal-entries-grid/journalEntries-grid.component';
import { PositionsGridComponent } from '@app/components/positions-grid/positions-grid.component';
import { MatIconModule, MatTableModule, MatCardModule } from '@angular/material';
import { DateTypesModule } from '@app/components/date-types/date-types.module';

describe('ManualBookingComponent', () => {
  let component: ManualBookingComponent;
  let fixture: ComponentFixture<ManualBookingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        ManualBookingComponent,
        JournalEntriesGridComponent,
        PositionsGridComponent
      ],
      imports: [
        NoopAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, { metaReducers: fromStore.metaReducers }),
        RefObjectSelectModule,
        ManualBookingFormModule,
        MatSnackBarModule,
        MatIconModule,
        MatTableModule,
        MatCardModule,
        MatInputModule,
        MatSelectModule,
        MatChipsModule,
        DateTypesModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManualBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
