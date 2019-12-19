import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule, MatTooltipModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';
import {fakeAsync, tick} from '@angular/core/testing';
import {generateMockPaymentAccount, PaymentAccount} from '@app/core/models/paymentAccount.model';

describe('PaymentMethodSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: PaymentMethodSelectComponent,
    imports: [
      ReactiveFormsModule,
      MatSelectModule,
      MatTooltipModule
    ],
    providers: [
      FormBuilder
    ]
  });

  let spectator: Spectator<PaymentMethodSelectComponent>;
  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with tooltip', () => {
    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));
    spectator.setInput('tooltip', 'test tooltip');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when disabled=true', () => {
    spectator.setInput('disabled', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should see paymentAccounts in select', async () => {
    const fixture = spectator.fixture;
    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));

    spectator.setInput('paymentAccounts', []);

    const trigger = fixture.debugElement.query(By.css('.mat-select-trigger')).nativeElement;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable().then(() => {
      const inquiryOptions = fixture.debugElement.queryAll(By.css('.mat-option-text'));
      expect(inquiryOptions.length).toEqual(1);
    });

    const paymentAccounts = [{
      accountType: 'cashBook',
      id: 123,
      uuid: 'uuid-123',
      created: '2019-01-01 00:00:00',
      updated: '2019-01-01 00:00:00',
      name: 'some name',
      currency: 'EUR',
      refObjectId: 444,
    }];
    spectator.setInput('paymentAccounts', paymentAccounts);
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable().then(() => {
      const inquiryOptions = fixture.debugElement.queryAll(By.css('.mat-option-text'));
      expect(inquiryOptions.length).toEqual(2);
    });
  });

  it('should call selectPaymentMethod function on select', () => {
    const payment: PaymentAccount = generateMockPaymentAccount();
    const fixture = spectator.fixture;
    const component = spectator.component;

    spectator.setInput('paymentAccounts', []);
    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));

    const selectEl = fixture.debugElement.query(By.css('mat-select'));

    spyOn(component.onSelectPaymentAccount, 'emit');
    component.selectPaymentMethod = jest.fn();
    selectEl.triggerEventHandler('selectionChange', {value: payment.id});

    expect(spectator.component.selectPaymentMethod).toHaveBeenCalledWith(payment.id);
  });

  it('should set to null paymentAccountId when disabled property is set to false', () => {
    const component = spectator.component;

    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));
    spectator.setInput('disabled', false);

    expect(component._formGroup.get('paymentAccountId').value).toBeNull();
  });

  it('should disable select when disabled property is set to true', fakeAsync(() => {
    const fixture = spectator.fixture;
    const component = spectator.component;

    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));
    spectator.setInput('disabled', true);

    tick(11);
    fixture.detectChanges();

    expect(component._formGroup.get('paymentAccountId').disabled).toBeTruthy();
  }));

  it('should enable select when disabled property is set to false', fakeAsync(() => {
    const fixture = spectator.fixture;
    const component = spectator.component;

    spectator.setInput('formGroup', new FormGroup({
      paymentAccountId: new FormControl(),
    }));
    spectator.setInput('disabled', false);

    spectator.tick(11);
    fixture.detectChanges();

    expect(component._formGroup.get('paymentAccountId').disabled).toBeFalsy();
  }));
});
