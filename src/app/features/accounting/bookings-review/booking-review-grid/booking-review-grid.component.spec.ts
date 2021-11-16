import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreModule } from '@ngrx/store';
import { UserService } from '@app/core/services/user.service';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';
import * as fromStore from '@app/core/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { BookingReviewGridComponent } from './booking-review-grid.component';

describe('BookingReviewGridComponent', () => {
  let component: BookingReviewGridComponent;
  let fixture: ComponentFixture<BookingReviewGridComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        providers: [UserService],
        declarations: [BookingReviewGridComponent],
        imports: [
          SharedTestModule.forRoot(),
          PositionsGridModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          TranslateModule.forRoot(),
          TealUIModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingReviewGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
