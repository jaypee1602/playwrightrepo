import { SharedTestModule } from '@app/shared/shared.module';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentAccountsSumComponent } from './payment-accounts-sum.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

describe('PaymentAccountsSumComponent', () => {
  let component: PaymentAccountsSumComponent;
  let fixture: ComponentFixture<PaymentAccountsSumComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentAccountsSumComponent ],
      imports: [
        RouterModule.forRoot([]),
        SharedTestModule.forRoot(),
        CardViewModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        TranslateModule.forRoot(),
      ],
      providers: [{provide: APP_BASE_HREF, useValue : '/' }]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentAccountsSumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
