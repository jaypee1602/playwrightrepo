import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {OpenPositionsComponent} from './open-positions.component';
import {MatBadgeModule, MatCard, MatCardModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {CommonModule} from '@angular/common';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';

describe('OpenPositionsComponent', () => {
  let component: OpenPositionsComponent;
  let fixture: ComponentFixture<OpenPositionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [OpenPositionsComponent],
      imports: [
        CommonModule,
        MatCardModule,
        MatBadgeModule,
        ChartsModule,
        MatTableModule,
        PaymentMethodSelectModule,
        MatProgressSpinnerModule,
        TransactionsModule,
        SettingsRefObjModule,
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OpenPositionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
