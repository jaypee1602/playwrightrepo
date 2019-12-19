import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {Store} from '@ngrx/store';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import {ReactiveFormsModule} from '@angular/forms';
import {MatFormFieldModule, MatSelectModule, MatTooltipModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {FormBuilder} from '@angular/forms';
import {PaymentMethodSelectContainer} from './payment-method-select.container';
import {PaymentMethodSelectComponent} from './payment-method-select.component';
import * as fromPayments from '@app/core/entities/payments';
import {getPaymentsAll} from '@app/core/entities';


describe('PaymentMethodSelectContainer', () => {
  let fixture: ComponentFixture<PaymentMethodSelectContainer>;
  let store: MockStore<fromPayments.PaymentsState>;
  let instance: PaymentMethodSelectContainer;
  const formBuilder: FormBuilder = new FormBuilder();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        PaymentMethodSelectContainer,
        PaymentMethodSelectComponent
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatSelectModule,
        MatTooltipModule
      ],
      providers: [
        provideMockStore({
          selectors: [
            {selector: getPaymentsAll, value: []}
          ],
        }),
        {provide: FormBuilder, useValue: formBuilder}
      ],
    });

    fixture = TestBed.createComponent(PaymentMethodSelectContainer);
    instance = fixture.componentInstance;
    store = TestBed.get(Store);

    instance.formGroup = formBuilder.group({
      paymentAccountId: null
    });

    spyOn(store, 'dispatch');
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });

  it('should dispatch a payments load on init', () => {
    const action = fromPayments.PaymentsActions.PaymentsLoad();

    fixture.detectChanges();

    expect(store.dispatch).toHaveBeenCalledWith(action);
  });
});
