import { TranslateModule } from '@ngx-translate/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { StoreModule } from '@ngrx/store';
import { UserService } from '@app/core/services/user.service';
import * as fromStore from '@app/core/store';
import { UsersSelectContainer } from './users-select.container';
import { UsersSelectComponent } from './users-select.component';

describe('UsersSelectContainer', () => {
  let fixture: ComponentFixture<UsersSelectContainer>;
  let instance: UsersSelectContainer;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [UsersSelectContainer, UsersSelectComponent],
        imports: [
          StoreModule.forRoot(fromStore.reducers, {
            metaReducers: fromStore.metaReducers,
          }),
          BrowserAnimationsModule,
          MatProgressSpinnerModule,
          TranslateModule.forRoot(),
          MatSelectModule,
        ],
        providers: [UserService],
      });

      fixture = TestBed.createComponent(UsersSelectContainer);
      instance = fixture.componentInstance;
    }),
  );

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
