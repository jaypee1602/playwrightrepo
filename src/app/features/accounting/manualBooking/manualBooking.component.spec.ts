import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ManualBookingComponent } from './manualBooking.component';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { MatSnackBarModule } from '@angular/material';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';

describe('ManualBookingComponent', () => {
  let component: ManualBookingComponent;
  let fixture: ComponentFixture<ManualBookingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ManualBookingComponent],
      imports: [
        NoopAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, { metaReducers: fromStore.metaReducers }),
        RefObjectSelectModule,
        ManualBookingFormModule,
        MatSnackBarModule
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
