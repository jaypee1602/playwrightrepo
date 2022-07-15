import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingReviewGridComponent } from '@app/features/accounting/bookings-review/booking-review-grid/booking-review-grid.component';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { BookingsReviewComponent } from './bookings-review.component';

describe('BookingsReviewComponent', () => {
  let component: BookingsReviewComponent;
  let fixture: ComponentFixture<BookingsReviewComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [BookingsReviewComponent, BookingReviewGridComponent],
        imports: [
          RouterModule.forRoot([]),
          SharedTestModule.forRoot(),
          BrowserAnimationsModule,
          MatSnackBarModule,
          MatDialogModule,
          RefObjectSelectModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          TranslateModule.forRoot(),
          PositionsGridModule,
          DateTypesModule,
          TealUIModule,
        ],
        providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingsReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
