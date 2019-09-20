import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsListComponent} from './transactions-list.component';
import {MatBadgeModule, MatCardModule, MatProgressSpinnerModule, MatTableDataSource, MatTableModule} from '@angular/material';
import {UtilsService} from '@app/core/services';
import {CommonModule} from '@angular/common';
import {ChartsModule} from 'ng2-charts';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TransactionsModule} from '@app/features/bank-accounting/transactions/transactions.module';
import {SettingsRefObjModule} from '@app/features/settings/refObjects/refObjects.module';

describe('TransactionsListComponent', () => {
  let component: TransactionsListComponent;
  let fixture: ComponentFixture<TransactionsListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsListComponent],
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
    fixture = TestBed.createComponent(TransactionsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
