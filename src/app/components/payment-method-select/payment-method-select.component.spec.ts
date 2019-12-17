import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule, MatTooltipModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {By} from '@angular/platform-browser';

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
});
