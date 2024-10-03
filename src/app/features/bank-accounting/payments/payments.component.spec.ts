import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { PaymentsGridComponent } from '@app/features/bank-accounting/payments/payments-grid/payments-grid.component';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { WINDOW } from '@app/shared/services/local/window.service';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { PaymentsComponent } from './payments.component';

describe('PaymentComponent', () => {
  let component: PaymentsComponent;
  let fixture: ComponentFixture<PaymentsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentsComponent, PaymentsGridComponent],
      imports: [
        SharedTestModule.forRoot(),
        BrowserAnimationsModule,
        CardViewModule,
        RefObjectSelectModule,
        HttpClientModule,
        RouterModule.forRoot([]),
        TranslateModule.forRoot(),
        MatSnackBarModule,
        NumberInputModule,
        TealUIModule,
        ApolloTestingModule,
      ],
      providers: [FinApiService, { provide: WINDOW, useValue: {} }],
    }).compileComponents();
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
