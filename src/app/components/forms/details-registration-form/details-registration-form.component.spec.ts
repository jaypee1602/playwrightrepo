import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {DetailsRegistrationFormComponent} from './details-registration-form.component';
import {
  MatDatepickerModule,
  MatDividerModule,
  MatIconModule,
  MatInputModule,
  MatNativeDateModule,
  MatProgressSpinnerModule,
  MatSelectModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CostCenterSelectModule} from '@app/components/cost-center-select/cost-center-select.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {AccountsSelectModule} from '@app/components/accounts-select/accounts-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';

describe('DetailsRegistrationFormComponent', () => {
  let component: DetailsRegistrationFormComponent;
  let fixture: ComponentFixture<DetailsRegistrationFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [DetailsRegistrationFormComponent],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatInputModule,
        MatDatepickerModule,
        MatDividerModule,
        MatSelectModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        CostCenterSelectModule,
        MatProgressSpinnerModule,
        AccountsSelectModule,
        NumberInputModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsRegistrationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
