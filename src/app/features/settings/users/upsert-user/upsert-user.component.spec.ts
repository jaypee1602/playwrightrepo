import {UpsertUserComponent} from './upsert-user.component';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatCheckboxModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {UsersSelectModule} from '@app/components/users-select/users-select.module';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockUser, generateMockUsers, User} from '@app/core/models';
import {By} from '@angular/platform-browser';

const fb = new FormBuilder();
const formGroup: FormGroup = fb.group({
  id: [''],
  username: [''],
  password: [''],
  email: [''],
  enabled: [''],
  copyRightsFromUserWithId: ['']
});

describe('UpsertUserComponent', () => {

  const createComponent = createComponentFactory({
    component: UpsertUserComponent,
    declarations: [UpsertUserComponent],
    imports: [
      BrowserAnimationsModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ReactiveFormsModule,
      MatFormFieldModule,
      MatCheckboxModule,
      MatInputModule,
      MatSelectModule,
      MatProgressSpinnerModule,
      UsersSelectModule
    ]
  });

  let spectator: Spectator<UpsertUserComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should patch user value, when user input is set', () => {
    const component = spectator.component;
    const user: User = generateMockUser();
    const users: User[] = generateMockUsers();

    component.formGroup.get('username').setValue('some name');

    spectator.setInput('users', users);
    spectator.setInput('user', user);

    expect(component.formGroup.get('id').value).toBe(user.id);
    expect(component.filteredUsers).not.toContain(user);
  });

  it('should not patch user, when user=null', () => {
    const component = spectator.component;
    const user = null;

    spectator.setInput('user', user);

    expect(component.formGroup.get('username').value).toBeNull();
  });

  it('should not patch users, when users=null', () => {
    const component = spectator.component;
    const users = null;

    spectator.setInput('users', users);

    expect(component._users).toBeUndefined();
  });

  it('should set filtered users when no user', () => {
    const component = spectator.component;
    const users: User[] = generateMockUsers();

    spectator.setInput('users', users);

    expect(component.filteredUsers).toBe(users);
  });

  it('should set filtered users when user is set', () => {
    const component = spectator.component;
    const user: User = generateMockUser();
    const users: User[] = generateMockUsers();

    spectator.setInput('user', user);
    spectator.setInput('users', users);

    expect(component.filteredUsers).toBeUndefined();
  });

  it('should emit onUpsertUser event and reset form on click button', () => {
    const component = spectator.component;
    const fixture = spectator.fixture;

    spectator.typeInElement('name', spectator.query('.mat-input-element'));

    spyOn(component.onUpsertUser, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.update-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.onUpsertUser.emit).toHaveBeenCalledTimes(1);
    expect(component.formGroup.get('username').value).toBeNull();
  });
});
