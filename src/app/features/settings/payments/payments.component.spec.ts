import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PaymentsComponent} from './payments.component';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {
  MatCheckboxModule,
  MatDialogModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatTableModule,
  MatSelectModule
} from '@angular/material';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PaymentsGridComponent} from '@app/features/settings/payments/payments-grid/payments-grid.component';
import {UpsertPaymentComponent} from '@app/features/settings/payments/upsert-payment/upsert-payment.component';
import {ReactiveFormsModule, FormsModule} from '@angular/forms';
import {PaymentFieldsContainer} from '@app/features/settings/payments/payment-fields/payment-fields.container';
import {PaymentFieldsComponent} from '@app/features/settings/payments/payment-fields/payment-fields.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {APP_BASE_HREF} from '@angular/common';

describe('PaymentComponent', () => {
  let component: PaymentsComponent;
  let fixture: ComponentFixture<PaymentsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        PaymentsComponent,
        PaymentsGridComponent,
        UpsertPaymentComponent,
        PaymentFieldsContainer,
        PaymentFieldsComponent
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatTableModule,
        MatIconModule,
        MatDialogModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
        CardViewModule,
        MatInputModule,
        RefObjectSelectModule,
        HttpClientModule,
        BankSearchSelectModule,
        MatSelectModule,
        FormsModule,
        RouterModule.forRoot([])
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
