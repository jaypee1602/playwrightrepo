import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { TransactionsModule } from '@app/features/bank-accounting/transactions/transactions.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { MatDialogModule } from '@angular/material/dialog';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CashBookDetailsModule } from '@app/features/bank-accounting/cash-book-details/cash-book-details.module';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TransactionAssignsGridComponent } from '@app/features/bank-accounting/matching/transaction-assigns-grid/transaction-assigns-grid.component';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { MatchingsGridComponent } from './matchings-grid/matchings-grid.component';
import { MatchingComponent } from './matching.component';
import { MatchingTransactionsGridComponent } from './matching-transactions-grid/matching-transactions-grid.component';

describe('MatchingComponent', () => {
  let component: MatchingComponent;
  let fixture: ComponentFixture<MatchingComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [
          MatchingComponent,
          MatchingsGridComponent,
          MatchingTransactionsGridComponent,
          TransactionAssignsGridComponent,
        ],
        imports: [
          HttpClientModule,
          RouterModule.forRoot([]),
          SharedTestModule.forRoot(),
          MatDialogModule,
          BrowserAnimationsModule,
          RefObjectSelectModule,
          TransactionsModule,
          PaymentMethodSelectModule,
          InfoUnitGridModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          TranslateModule.forRoot(),
          CashBookDetailsModule,
          JournalEntriesGridModule,
        ],
        providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(MatchingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
