import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTestModule } from '@app/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { TranslateModule } from '@ngx-translate/core';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { TealUIModule } from '@teal-ui';
import { UsersRolesComponent } from './users-roles.component';

describe('UsersRolesComponent', () => {
  let component: UsersRolesComponent;
  let fixture: ComponentFixture<UsersRolesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UsersRolesComponent],
      imports: [
        SharedTestModule.forRoot(),
        BrowserAnimationsModule,
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
        UsersSelectModule,
        TealUIModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UsersRolesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
