import {async, ComponentFixture, TestBed} from '@angular/core/testing';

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

xdescribe('CashBookDetailsComponent', () => {
  let component: CashBookDetailsComponent;
  let fixture: ComponentFixture<CashBookDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        CashBookDetailsComponent,
        TransactionFieldsComponent,
        CashbookTransactionsGridComponent,
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        RouterModule.forRoot([]),
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatDatepickerModule,
        MatIconModule,
        MatTableModule,
        CardViewModule,
        NumberInputModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CashBookDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
