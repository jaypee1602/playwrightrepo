import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';
import { PositionsGridComponent } from '@app/components/positions-grid/positions-grid.component';
import { DateTypesModule } from '@app/components/date-types/date-types.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { JournalEntriesGridComponent } from '../journal-entries-grid/journalEntries-grid.component';
import { ManualBookingComponent } from './manualBooking.component';

describe('ManualBookingComponent', () => {
  let component: ManualBookingComponent;
  let fixture: ComponentFixture<ManualBookingComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [
          ManualBookingComponent,
          JournalEntriesGridComponent,
          PositionsGridComponent,
        ],
        imports: [
          SharedTestModule.forRoot(),
          NoopAnimationsModule,
          MatDialogModule,
          TranslateModule.forRoot(),
          MatSnackBarModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          RefObjectSelectModule,
          ManualBookingFormModule,
          DateTypesModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(ManualBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
