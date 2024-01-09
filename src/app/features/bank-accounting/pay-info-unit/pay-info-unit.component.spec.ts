import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { MatDialogModule } from '@angular/material/dialog';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { PaymentsModule } from '@app/features/bank-accounting/payments/payments.module';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { WINDOW } from '@app/shared/services/local/window.service';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { PayInfoUnitComponent } from './pay-info-unit.component';

describe('PayInfoUnitComponent', () => {
  let component: PayInfoUnitComponent;
  let fixture: ComponentFixture<PayInfoUnitComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PayInfoUnitComponent],
      imports: [
        HttpClientModule,
        NoopAnimationsModule,
        RouterModule.forRoot([]),
        SharedTestModule.forRoot(),
        MatDialogModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        InfoUnitGridModule,
        PaymentsModule,
        TranslateModule.forRoot(),
        RefObjectSelectModule,
        TealUIModule,
        ApolloTestingModule,
      ],
      providers: [
        { provide: APP_BASE_HREF, useValue: '/' },
        FinApiService,
        { provide: WINDOW, useValue: {} },
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PayInfoUnitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
