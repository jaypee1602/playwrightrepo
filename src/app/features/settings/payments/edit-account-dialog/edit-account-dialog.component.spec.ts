import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {EditAccountDialogComponent} from './edit-account-dialog.component';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {PaymentFieldsContainer} from '@app/features/settings/payments/payment-fields/payment-fields.container';
import {ReactiveFormsModule} from '@angular/forms';
import {PaymentFieldsComponent} from '@app/features/settings/payments/payment-fields/payment-fields.component';
import {MAT_DIALOG_DATA, MatDialogModule, MatInputModule} from '@angular/material';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('EditAccountDialogComponent', () => {
  let component: EditAccountDialogComponent;
  let fixture: ComponentFixture<EditAccountDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        EditAccountDialogComponent,
        PaymentFieldsContainer,
        PaymentFieldsComponent
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        BankSearchSelectModule,
        MatInputModule,
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} }
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditAccountDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
