import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { ReactiveFormsModule } from '@angular/forms';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PreAscertainedFormComponent } from './pre-ascertained-form.component';

describe('PreRegistrationFormComponent', () => {
  let component: PreAscertainedFormComponent;
  let fixture: ComponentFixture<PreAscertainedFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PreAscertainedFormComponent],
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
    fixture = TestBed.createComponent(PreAscertainedFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
