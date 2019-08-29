import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PreRegistrationFormComponent} from './pre-registration-form.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CostCenterSelectModule} from '@app/components/cost-center-select/cost-center-select.module';
import {MatCheckboxModule, MatInputModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';

describe('PreRegistrationFormComponent', () => {
  let component: PreRegistrationFormComponent;
  let fixture: ComponentFixture<PreRegistrationFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PreRegistrationFormComponent],
      imports: [
        ReactiveFormsModule,
        MatInputModule,
        MatCheckboxModule,
        CostCenterSelectModule,
        RefObjectSelectModule,
        CategoriesSelectModule,
        PaymentMethodSelectModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PreRegistrationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
