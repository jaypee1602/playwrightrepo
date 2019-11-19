import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {BankBalanceComponent} from './bank-balance.component';
import {CommonModule} from '@angular/common';
import {MatBadgeModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('BankBalanceComponent', () => {
  let component: BankBalanceComponent;
  let fixture: ComponentFixture<BankBalanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BankBalanceComponent],
      imports: [
        CommonModule,
        MatBadgeModule,
        ChartsModule,
        MatTableModule,
        PaymentMethodSelectModule,
        MatProgressSpinnerModule,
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
