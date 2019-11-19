import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {OverviewChartComponent} from './overview-chart.component';
import {MatBadgeModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {CommonModule} from '@angular/common';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';

describe('OverviewChartComponent', () => {
  let component: OverviewChartComponent;
  let fixture: ComponentFixture<OverviewChartComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [OverviewChartComponent],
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
    fixture = TestBed.createComponent(OverviewChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
