import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CardViewModule } from '@app/components/card-view/card-view.module';
import { PaymentsGridComponent } from '@app/features/settings/payments/payments-grid/payments-grid.component';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { FinApiService } from '@app/shared/services/fin-api/fin-api.service';
import { WINDOW } from '@app/core/services/window.service';
import { PaymentsComponent } from './payments.component';

describe('PaymentComponent', () => {
  let component: PaymentsComponent;
  let fixture: ComponentFixture<PaymentsComponent>;

  beforeEach(
    waitForAsync(() => {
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
        ],
        providers: [FinApiService, { provide: WINDOW, useValue: {} }],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
