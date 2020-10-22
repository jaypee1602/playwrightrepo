import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BookingReviewGridComponent} from './booking-review-grid.component';
import {MatChipsModule, MatIconModule, MatTableModule} from '@angular/material';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import { UserService } from '@app/core/services/user.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('BookingReviewGridComponent', () => {
  let component: BookingReviewGridComponent;
  let fixture: ComponentFixture<BookingReviewGridComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      providers: [UserService],
      declarations: [BookingReviewGridComponent],
      imports: [
        MatTableModule,
        MatIconModule,
        MatChipsModule,
        PositionsGridModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingReviewGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
