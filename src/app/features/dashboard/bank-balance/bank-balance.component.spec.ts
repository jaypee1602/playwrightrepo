import { SharedTestModule } from './../../../shared/shared.module';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BankBalanceComponent} from './bank-balance.component';
import {MatBadgeModule} from '@angular/material';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import { TranslateModule } from '@ngx-translate/core';

describe('BankBalanceComponent', () => {
  let component: BankBalanceComponent;
  let fixture: ComponentFixture<BankBalanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BankBalanceComponent],
      imports: [
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
        MatBadgeModule,
        ChartsModule,
        PaymentMethodSelectModule,
        TransactionsModule,
        SettingsRefObjModule,
        CardViewModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BankBalanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
