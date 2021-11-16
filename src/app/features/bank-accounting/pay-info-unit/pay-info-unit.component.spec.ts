import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { MatDialogModule } from '@angular/material/dialog';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { PaymentsModule } from '@app/features/settings/payments/payments.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
import { PayInfoUnitComponent } from './pay-info-unit.component';

describe('PayInfoUnitComponent', () => {
  let component: PayInfoUnitComponent;
  let fixture: ComponentFixture<PayInfoUnitComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [PayInfoUnitComponent],
        imports: [
          HttpClientModule,
          BrowserAnimationsModule,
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
        ],
        providers: [{ provide: APP_BASE_HREF, useValue: '/' }],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(PayInfoUnitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
