import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialogModule } from '@angular/material/dialog';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { BankAccountPaymentsGridComponent } from './bank-account-payments-grid/bank-account-payments-grid.component';
import { BankAccountPaymentsComponent } from './bank-account-payments.component';

describe('BankAccountPaymentsComponent', () => {
  let component: BankAccountPaymentsComponent;
  let fixture: ComponentFixture<BankAccountPaymentsComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        imports: [
          SharedTestModule.forRoot(),
          MatDialogModule,
          RefObjectSelectModule,
          NoopAnimationsModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          TranslateModule.forRoot(),
          PaymentMethodSelectModule,
        ],
        declarations: [
          BankAccountPaymentsComponent,
          BankAccountPaymentsGridComponent,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(BankAccountPaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
