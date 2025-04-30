import { TranslateModule } from '@ngx-translate/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormBuilder } from '@angular/forms';
import { getPaymentsAll } from '@app/store/entities/payments';
import { SharedTestModule } from '@app/shared/shared.module';
import { PaymentMethodSelectContainerComponent } from './payment-method-select.container';
import { PaymentMethodSelectComponent } from './payment-method-select.component';

describe('PaymentMethodSelectContainerComponent', () => {
  let fixture: ComponentFixture<PaymentMethodSelectContainerComponent>;
  let instance: PaymentMethodSelectContainerComponent;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentMethodSelectContainerComponent, PaymentMethodSelectComponent],
      imports: [BrowserAnimationsModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
      providers: [
        provideMockStore({
          selectors: [{ selector: getPaymentsAll, value: [] }],
        }),
        { provide: FormBuilder, useValue: formBuilder },
      ],
    });

    fixture = TestBed.createComponent(PaymentMethodSelectContainerComponent);
    instance = fixture.componentInstance;

    instance.formGroup = formBuilder.group({
      paymentAccount: null,
    });
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
