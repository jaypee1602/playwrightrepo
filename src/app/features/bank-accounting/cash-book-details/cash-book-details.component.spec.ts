import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CashBookDetailsComponent} from './cash-book-details.component';
import {TransactionFieldsComponent} from './transaction-fields/transaction-fields.component';
import {CashbookTransactionsGridComponent} from './cashbook-transactions-grid/cashbook-transactions-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {
  MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTableModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {RouterModule} from '@angular/router';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {APP_BASE_HREF} from '@angular/common';


describe('CashBookDetailsComponent', () => {

  const createComponent = createComponentFactory({
    component: CashBookDetailsComponent,
    imports: [
      BrowserAnimationsModule,
      ReactiveFormsModule,
      RouterModule.forRoot([]),
      MatInputModule,
      MatSelectModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatDatepickerModule,
      MatIconModule,
      MatTableModule,
      CardViewModule,
      NumberInputModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
    ],
    providers: [{provide: APP_BASE_HREF, useValue : '/' }],
    declarations: [
      CashBookDetailsComponent,
      TransactionFieldsComponent,
      CashbookTransactionsGridComponent,
    ],
  });

  let spectator: Spectator<CashBookDetailsComponent>;

  beforeEach(() => spectator = createComponent());

  xit('should create', () => {
    const app = spectator.component;
    expect(app).toBeTruthy();
  });
});
