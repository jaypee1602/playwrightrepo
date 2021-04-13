import { SharedTestModule } from '@app/shared/shared.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateMockUser, generateMockUsers, User } from '@app/core/models';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { UpsertUserComponent } from './upsert-user.component';

describe('UpsertUserComponent', () => {
  const createComponent = createComponentFactory({
    component: UpsertUserComponent,
    declarations: [UpsertUserComponent],
    imports: [
      BrowserAnimationsModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      UsersSelectModule,
    ],
  });

  let spectator: Spectator<UpsertUserComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should patch user value, when user input is set', () => {
    const { component } = spectator;
    const user: User = generateMockUser();
    const users: User[] = generateMockUsers();

    component.formGroup.get('firstName').setValue('some name');

    spectator.setInput('users', users);
    spectator.setInput('user', user);

    expect(component.formGroup.get('id').value).toBe(user.id);
    expect(component.filteredUsers).not.toContain(user);
  });

  it('should not patch user, when user=null', () => {
    const { component } = spectator;
    const user = null;

    spectator.setInput('user', user);

    expect(component.formGroup.get('firstName').value).toBeNull();
  });

  it('should not patch users, when users=null', () => {
    const { component } = spectator;
    const users = null;

    spectator.setInput('users', users);

    expect(component._users).toBeUndefined();
  });

  it('should set filtered users when no user', () => {
    const { component } = spectator;
    const users: User[] = generateMockUsers();

    spectator.setInput('users', users);

    expect(component.filteredUsers).toBe(users);
  });

  it('should set filtered users when user is set', () => {
    const { component } = spectator;
    const user: User = generateMockUser();
    const users: User[] = generateMockUsers();

    spectator.setInput('user', user);
    spectator.setInput('users', users);

    expect(component.filteredUsers).toBeUndefined();
  });

  it('should emit upsertUser event and reset form on click button', () => {
    const { component } = spectator;
    const { fixture } = spectator;

    spectator.typeInElement('name', spectator.query('.mat-input-element'));

    spyOn(component.upsertUser, 'emit');

    const btnElement = fixture.debugElement.query(By.css('.update-btn'));
    btnElement.triggerEventHandler('click', null);

    expect(component.upsertUser.emit).toHaveBeenCalledTimes(1);
    expect(component.formGroup.get('firstName').value).toBeNull();
  });
});
