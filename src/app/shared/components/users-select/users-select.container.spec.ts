import { TranslateModule } from '@ngx-translate/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { StoreModule } from '@ngrx/store';
import { UserService } from '@app/shared/services/local/user.service';
import * as fromStore from '@app/store';
import { UsersSelectContainerComponent } from './users-select.container';
import { UsersSelectComponent } from './users-select.component';

describe('UsersSelectContainerComponent', () => {
  let fixture: ComponentFixture<UsersSelectContainerComponent>;
  let instance: UsersSelectContainerComponent;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [UsersSelectContainerComponent, UsersSelectComponent],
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

    fixture = TestBed.createComponent(UsersSelectContainerComponent);
    instance = fixture.componentInstance;
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });
});
