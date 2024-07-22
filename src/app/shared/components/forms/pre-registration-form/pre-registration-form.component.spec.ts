import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { ReactiveFormsModule } from '@angular/forms';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { PreRegistrationFormComponent } from '@app/shared/components/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('PreRegistrationFormComponent', () => {
  let component: PreRegistrationFormComponent;
  let fixture: ComponentFixture<PreRegistrationFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PreRegistrationFormComponent],
      imports: [
        ReactiveFormsModule,
        CostCentersSelectModule,
        RefObjectSelectModule,
        CategoriesSelectModule,
        PaymentMethodSelectModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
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
