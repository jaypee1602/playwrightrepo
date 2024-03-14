import { TranslateModule } from '@ngx-translate/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { By } from '@angular/platform-browser';
import { fakeAsync, tick } from '@angular/core/testing';
import { BankAccount, generateMockPaymentAccount } from '@app/shared/models';
import { SharedTestModule } from '@app/shared/shared.module';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { PaymentMethodSelectComponent } from './payment-method-select.component';

describe('PaymentMethodSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: PaymentMethodSelectComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), NoopAnimationsModule],
    providers: [FormBuilder],
  });

  let spectator: Spectator<PaymentMethodSelectComponent>;
  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should match snapshot without params', () => {
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot with tooltip', () => {
    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );
    spectator.setInput('tooltip', 'test tooltip');
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should match snapshot when disabled=true', () => {
    spectator.setInput('disabled', true);
    expect(spectator.fixture).toMatchSnapshot();
  });

  it('should see paymentAccounts in select', async () => {
    const { fixture } = spectator;
    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );

    spectator.setInput('paymentAccounts', []);

    const trigger = fixture.debugElement.query(By.css('.mat-mdc-select-trigger')).nativeElement;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable().then(() => {
      const inquiryOptions = fixture.debugElement.queryAll(By.css('.mdc-list-item__primary-text'));
      expect(inquiryOptions.length).toEqual(1);
    });

    const paymentAccounts = [
      {
        id: 123,
        uuid: 'uuid-123',
        created: '2019-01-01 00:00:00',
        updated: '2019-01-01 00:00:00',
        name: 'some name',
        currency: 'EUR',
        refObjectId: 444,
      },
    ];
    spectator.setInput('paymentAccounts', paymentAccounts);
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable().then(() => {
      const inquiryOptions = fixture.debugElement.queryAll(By.css('.mdc-list-item__primary-text'));
      expect(inquiryOptions.length).toEqual(2);
    });
  });

  it('should call selectPaymentMethod function on select', () => {
    const payment: BankAccount = generateMockPaymentAccount();
    const { fixture } = spectator;
    const { component } = spectator;

    spectator.setInput('paymentAccounts', []);
    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );

    const selectEl = fixture.debugElement.query(By.css('mat-select'));

    jest.spyOn(component.selectPaymentAccount, 'emit');
    component.selectPaymentMethod = jest.fn();
    selectEl.triggerEventHandler('selectionChange', { value: payment.id });

    expect(spectator.component.selectPaymentMethod).toHaveBeenCalledWith(payment.id);
  });

  it('should set to null paymentAccount when disabled property is set to false', () => {
    const { component } = spectator;

    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );
    spectator.setInput('disabled', false);

    expect(component._formGroup.get('paymentAccount').value).toBeNull();
  });

  it('should disable select when disabled property is set to true', fakeAsync(() => {
    const { fixture } = spectator;
    const { component } = spectator;

    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );
    spectator.setInput('disabled', true);

    tick(11);
    fixture.detectChanges();

    expect(component._formGroup.get('paymentAccount').disabled).toBeTruthy();
  }));

  it('should enable select when disabled property is set to false', fakeAsync(() => {
    const { fixture } = spectator;
    const { component } = spectator;

    spectator.setInput(
      'formGroup',
      new FormGroup({
        paymentAccount: new FormControl(),
      }),
    );
    spectator.setInput('disabled', false);

    spectator.tick(11);
    fixture.detectChanges();

    expect(component._formGroup.get('paymentAccount').disabled).toBeFalsy();
  }));
});
