import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAccountPaymentsComponent } from './bank-account-payments.component';

import {CommonModule} from '@angular/common';
import {
  MatButtonModule,
  MatTableModule,
  MatIconModule,
  MatChipsModule,
  MatProgressSpinnerModule,
} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid/bank-account-payments-grid.component';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';


describe('BankAccountPaymentsComponent', () => {
  let component: BankAccountPaymentsComponent;
  let fixture: ComponentFixture<BankAccountPaymentsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        CommonModule,
        MatButtonModule,
        MatTableModule,
        MatIconModule,
        MatProgressSpinnerModule,
        RefObjectSelectModule,
        MatChipsModule,
        NoopAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        PaymentMethodSelectModule
      ],
      declarations: [ BankAccountPaymentsComponent, BankAccountPaymentsGridComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BankAccountPaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
