import { SharedTestModule } from './../../../shared/shared.module';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {PaymentsComponent} from './payments.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PaymentsGridComponent} from '@app/features/settings/payments/payments-grid/payments-grid.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {ButtonModule} from '@app/components/button/button.module';
import {MatSnackBarModule} from '@angular/material';
import {TranslateModule} from '@ngx-translate/core';

describe('PaymentComponent', () => {
  let component: PaymentsComponent;
  let fixture: ComponentFixture<PaymentsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        PaymentsComponent,
        PaymentsGridComponent
      ],
      imports: [
        SharedTestModule.forRoot(),
        BrowserAnimationsModule,
        CardViewModule,
        RefObjectSelectModule,
        HttpClientModule,
        BankSearchSelectModule,
        RouterModule.forRoot([]),
        TranslateModule.forRoot(),
        MatSnackBarModule,
        ButtonModule
      ]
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
