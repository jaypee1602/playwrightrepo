import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { ManualBookingFormModule } from '@app/shared/components/forms/manual-booking-form/manual-booking-form.module';
import { PositionsGridComponent } from '@app/shared/components/positions-grid/positions-grid.component';
import { SharedTestModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { JournalEntriesGridComponent } from '../journal-entries-grid/journalEntries-grid.component';
import { ManualBookingComponent } from './manual-booking.component';

describe('ManualBookingComponent', () => {
  let component: ManualBookingComponent;
  let fixture: ComponentFixture<ManualBookingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ManualBookingComponent, JournalEntriesGridComponent, PositionsGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        BrowserAnimationsModule,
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
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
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
