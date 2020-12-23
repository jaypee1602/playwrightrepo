import { SharedTestModule } from './../../../shared/shared.module';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {OverviewChartComponent} from './overview-chart.component';
import {MatBadgeModule} from '@angular/material';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import { TranslateModule } from '@ngx-translate/core';

describe('OverviewChartComponent', () => {
  let component: OverviewChartComponent;
  let fixture: ComponentFixture<OverviewChartComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [OverviewChartComponent],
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
    fixture = TestBed.createComponent(OverviewChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
