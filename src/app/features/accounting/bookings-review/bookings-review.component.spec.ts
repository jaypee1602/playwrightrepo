import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BookingsReviewComponent} from './bookings-review.component';
import {ReactiveFormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatChipsModule,
  MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSnackBarModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {BookingReviewGridComponent} from '@app/features/accounting/bookings-review/booking-review-grid/booking-review-grid.component';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {HttpClientModule} from '@angular/common/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';
import {DateTypesModule} from '@app/components/date-types/date-types.module';

describe('BookingsReviewComponent', () => {
  let component: BookingsReviewComponent;
  let fixture: ComponentFixture<BookingsReviewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        BookingsReviewComponent,
        BookingReviewGridComponent
      ],
      imports: [
        RouterModule.forRoot([]),
        BrowserAnimationsModule,
        ReactiveFormsModule,
        HttpClientModule,
        MatInputModule,
        MatTableModule,
        MatButtonModule,
        MatIconModule,
        MatSortModule,
        MatChipsModule,
        MatDatepickerModule,
        MatProgressSpinnerModule,
        RefObjectSelectModule,
        MatSelectModule,
        DirectivesModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        PositionsGridModule,
        MatSnackBarModule,
        DateTypesModule
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingsReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
