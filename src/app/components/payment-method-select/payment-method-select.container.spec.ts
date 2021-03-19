import { TranslateModule } from '@ngx-translate/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormBuilder } from '@angular/forms';
import { getPaymentsAll } from '@app/core/entities';
import { SharedTestModule } from '@app/shared/shared.module';
import { PaymentMethodSelectContainer } from './payment-method-select.container';
import { PaymentMethodSelectComponent } from './payment-method-select.component';

describe('PaymentMethodSelectContainer', () => {
  let fixture: ComponentFixture<PaymentMethodSelectContainer>;
  let instance: PaymentMethodSelectContainer;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [
          PaymentMethodSelectContainer,
          PaymentMethodSelectComponent,
        ],
        imports: [
          BrowserAnimationsModule,
          SharedTestModule.forRoot(),
          TranslateModule.forRoot(),
        ],
        providers: [
          provideMockStore({
            selectors: [{ selector: getPaymentsAll, value: [] }],
          }),
          { provide: FormBuilder, useValue: formBuilder },
        ],
      });

      fixture = TestBed.createComponent(PaymentMethodSelectContainer);
      instance = fixture.componentInstance;

      instance.formGroup = formBuilder.group({
        paymentAccount: null,
      });
    }),
  );

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
