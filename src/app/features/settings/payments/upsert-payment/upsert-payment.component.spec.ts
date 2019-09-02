import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UpsertPaymentComponent} from './upsert-payment.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {ReactiveFormsModule} from '@angular/forms';
import {PaymentFieldsContainer} from '@app/features/settings/payments/payment-fields/payment-fields.container';
import {PaymentFieldsComponent} from '@app/features/settings/payments/payment-fields/payment-fields.component';
import {MatCheckboxModule, MatInputModule} from '@angular/material';

describe('UpsertPaymentComponent', () => {
  let component: UpsertPaymentComponent;
  let fixture: ComponentFixture<UpsertPaymentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        UpsertPaymentComponent,
        PaymentFieldsContainer,
        PaymentFieldsComponent
      ],
      imports: [
        ReactiveFormsModule,
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        MatInputModule,
        MatCheckboxModule
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsertPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
