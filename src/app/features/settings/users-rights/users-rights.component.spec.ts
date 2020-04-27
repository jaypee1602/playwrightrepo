import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UsersRightsComponent} from './users-rights.component';
import {
  MatButtonModule,
  MatCheckboxModule,
  MatIconModule,
  MatMenuModule,
  MatProgressSpinnerModule,
  MatRadioModule,
  MatButtonToggleModule,
  MatSelectModule
} from '@angular/material';
import {CommonModule} from '@angular/common';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TagInputModule} from 'ngx-chips';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ButtonModule} from '@app/components/button/button.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {RefObjectPaymentMethodSelectModule} from '@app/components/ref-object-payment-method-select/ref-object-payment-method-select.module';
import {HttpClientModule} from '@angular/common/http';

describe('UsersComponent', () => {
  let component: UsersRightsComponent;
  let fixture: ComponentFixture<UsersRightsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UsersRightsComponent],
      imports: [
        CommonModule,
        MatMenuModule,
        MatIconModule,
        MatButtonModule,
        MatSelectModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
        MatRadioModule,
        RefObjectSelectModule,
        RefObjectPaymentMethodSelectModule,
        PaymentMethodSelectModule,
        TagInputModule,
        FormsModule,
        ReactiveFormsModule,
        ButtonModule,
        MatButtonToggleModule,
        HttpClientModule,
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UsersRightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
