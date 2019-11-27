import {async, ComponentFixture, TestBed} from '@angular/core/testing';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {Store} from '@ngrx/store';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import * as fromUsers from '@app/core/entities/users';
import {getUsersAll, getUsersIsLoading} from '@app/core/entities';
import {UsersSelectContainer} from './users-select.container';
import {UsersSelectComponent} from './users-select.component';


describe('UsersSelectContainer', () => {
  let fixture: ComponentFixture<UsersSelectContainer>;
  let store: MockStore<fromUsers.UsersState>;
  let instance: UsersSelectContainer;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        UsersSelectContainer,
        UsersSelectComponent
      ],
      imports: [
        BrowserAnimationsModule,
        MatProgressSpinnerModule,
        MatSelectModule
      ],
      providers: [
        provideMockStore({
          selectors: [
            {selector: getUsersAll, value: []},
            {selector: getUsersIsLoading, value: false},
          ],
        }),
      ],
    });

    fixture = TestBed.createComponent(UsersSelectContainer);
    instance = fixture.componentInstance;
    store = TestBed.get(Store);

    spyOn(store, 'dispatch');
  }));

  it('should create', () => {
    expect(instance).toBeTruthy();
  });

  it('should dispatch a users load on init', () => {
    const action = fromUsers.UsersActions.UsersLoad();

    fixture.detectChanges();

    expect(store.dispatch).toHaveBeenCalledWith(action);
  });
});
