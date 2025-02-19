import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { MatDialogModule } from '@angular/material/dialog';
import { TransactionsGridComponent } from '@app/features/bank-accounting/transactions/transactions-grid/transactions-grid.component';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CashBookDetailsModule } from '@app/features/bank-accounting/cash-books/cash-book-details/cash-book-details.module';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { TransactionsContainerComponent } from './transactions-container.component';

describe('TransactionsContainerComponent', () => {
  let component: TransactionsContainerComponent;
  let fixture: ComponentFixture<TransactionsContainerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionsContainerComponent, TransactionsGridComponent],
      imports: [
        HttpClientModule,
        RouterModule.forRoot([]),
        BrowserAnimationsModule,
        SharedTestModule.forRoot(),
        ApolloTestingModule,
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        PaymentMethodSelectModule,
        CashBookDetailsModule,
        TranslateModule.forRoot(),
        RefObjectSelectModule,
      ],
      providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
