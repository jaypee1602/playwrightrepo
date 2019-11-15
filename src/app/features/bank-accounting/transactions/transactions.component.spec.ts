import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {TransactionsComponent} from './transactions.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {
  MatCheckboxModule,
  MatIconModule,
  MatInputModule,
  MatPaginatorModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTableModule
} from '@angular/material';
import {TransactionsGridComponent} from '@app/features/bank-accounting/transactions/transactions-grid/transactions-grid.component';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {CashBookDetailsModule} from '@app/features/bank-accounting/cash-book-details/cash-book-details.module';

describe('TransactionsComponent', () => {
  let component: TransactionsComponent;
  let fixture: ComponentFixture<TransactionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        TransactionsComponent,
        TransactionsGridComponent
      ],
      imports: [
        BrowserAnimationsModule,
        MatIconModule,
        MatTableModule,
        MatProgressSpinnerModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        PaymentMethodSelectModule,
        MatCheckboxModule,
        MatInputModule,
        MatSelectModule,
        MatPaginatorModule,
        CashBookDetailsModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
