import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { RouterModule } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { APP_BASE_HREF } from '@angular/common';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { CashbookTransactionsGridComponent } from './cashbook-transactions-grid/cashbook-transactions-grid.component';
import { TransactionFieldsComponent } from './transaction-fields/transaction-fields.component';
import { CashBookDetailsComponent } from './cash-book-details.component';

describe('CashBookDetailsComponent', () => {
  const createComponent = createComponentFactory({
    component: CashBookDetailsComponent,
    imports: [
      BrowserAnimationsModule,
      RouterModule.forRoot([]),
      SharedTestModule.forRoot(),
      MatDatepickerModule,
      CardViewModule,
      NumberInputModule,
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
    providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
    declarations: [CashBookDetailsComponent, TransactionFieldsComponent, CashbookTransactionsGridComponent],
  });

  let spectator: Spectator<CashBookDetailsComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  xit('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
