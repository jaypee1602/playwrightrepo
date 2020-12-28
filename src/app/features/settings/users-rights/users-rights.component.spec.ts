import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {UsersRightsComponent} from './users-rights.component';
import {
  MatDialogModule
} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {TagInputModule} from 'ngx-chips';
import {ButtonModule} from '@app/components/button/button.module';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {HttpClientModule} from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';

describe('UserRightsComponent', () => {
  let component: UsersRightsComponent;
  let fixture: ComponentFixture<UsersRightsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [UsersRightsComponent],
      imports: [
        SharedTestModule.forRoot(),
        MatDialogModule,
        RefObjectSelectModule,
        PaymentMethodSelectModule,
        TagInputModule,
        ButtonModule,
        HttpClientModule,
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        TranslateModule.forRoot(),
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
