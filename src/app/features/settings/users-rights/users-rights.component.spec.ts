import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDialogModule } from '@angular/material/dialog';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { TagInputModule } from 'ngx-chips';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { UsersRolesModule } from '@app/features/settings/users-rights/users-roles/users-roles.module';
import { TealUIModule } from '@teal-ui';
import { UsersRightsComponent } from './users-rights.component';

describe('UserRightsComponent', () => {
  let component: UsersRightsComponent;
  let fixture: ComponentFixture<UsersRightsComponent>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [UsersRightsComponent],
        imports: [
          SharedTestModule.forRoot(),
          MatDialogModule,
          RefObjectSelectModule,
          PaymentMethodSelectModule,
          TagInputModule,
          HttpClientModule,
          BrowserAnimationsModule,
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          TranslateModule.forRoot(),
          UsersRolesModule,
          TealUIModule,
        ],
      }).compileComponents();
    }),
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(UsersRightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
