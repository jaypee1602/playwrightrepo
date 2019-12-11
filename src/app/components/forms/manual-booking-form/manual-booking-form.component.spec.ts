import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManualBookingFormComponent } from './manual-booking-form.component';
import {
  MatDatepickerModule,
  MatDividerModule,
  MatInputModule,
  MatNativeDateModule,
  MatSelectModule,
  MatButtonModule,
  MatSlideToggleModule,
  MatCardModule,
  MatProgressSpinnerModule
} from '@angular/material';
import { ReactiveFormsModule } from '@angular/forms';
import { CostCenterSelectModule } from '@app/components/cost-center-select/cost-center-select.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';

xdescribe('ManualBookingFormComponent', () => {
  let component: ManualBookingFormComponent;
  let fixture: ComponentFixture<ManualBookingFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ManualBookingFormComponent],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatInputModule,
        MatDatepickerModule,
        MatDividerModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatButtonModule,
        MatSlideToggleModule,
        MatCardModule,
        MatProgressSpinnerModule,
        CostCenterSelectModule,
        AccountsSelectModule,
        NumberInputModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManualBookingFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
