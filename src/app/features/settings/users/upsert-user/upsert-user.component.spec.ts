import { SharedTestModule } from '@app/shared/shared.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateMockUser, User } from '@app/shared/models';
import { TranslateModule } from '@ngx-translate/core';
import { TealUIModule } from '@teal-ui';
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
      TealUIModule,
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

    component.formGroup.get('firstName').setValue('some name');

    spectator.setInput('user', user);

    expect(component.formGroup.get('id').value).toBe(user.id);
  });

  it('should not patch user, when user=null', () => {
    const { component } = spectator;
    const user = null;

    spectator.setInput('user', user);

    expect(component.formGroup.get('firstName').value).toBeNull();
  });
});
