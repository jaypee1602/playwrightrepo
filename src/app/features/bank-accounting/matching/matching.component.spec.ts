import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { APP_BASE_HREF } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { CashBookDetailsModule } from '@app/features/bank-accounting/cash-books/cash-book-details/cash-book-details.module';
import { TransactionsModule } from '@app/features/bank-accounting/transactions/transactions.module';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedTestModule } from '@app/shared/shared.module';
import * as fromStore from '@app/store';
import { StoreModule } from '@ngrx/store';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { MatchingComponent } from './matching.component';
import { TransactionAssignsGridComponent } from './transaction-assign/transaction-assigns-grid/transaction-assigns-grid.component';

describe('MatchingComponent', () => {
  let component: MatchingComponent;
  let fixture: ComponentFixture<MatchingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [MatchingComponent, TransactionAssignsGridComponent],
      imports: [
        HttpClientModule,
        RouterModule.forRoot([]),
        SharedTestModule.forRoot(),
        MatDialogModule,
        NoopAnimationsModule,
        RefObjectSelectModule,
        TransactionsModule,
        ApolloTestingModule,
        PaymentMethodSelectModule,
        InfoUnitGridModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
        CashBookDetailsModule,
        JournalEntriesGridModule,
        TealUIModule,
      ],
      providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MatchingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
