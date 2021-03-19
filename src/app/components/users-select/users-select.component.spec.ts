import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { By } from '@angular/platform-browser';
import { generateMockUser, User } from '@app/core/models';
import { UsersSelectComponent } from './users-select.component';

describe('UsersSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: UsersSelectComponent,
    imports: [
      BrowserAnimationsModule,
      MatSelectModule,
      MatProgressSpinnerModule,
    ],
  });

  let spectator: Spectator<UsersSelectComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should emit onSelectUsers event on select', () => {
    const { fixture } = spectator;
    const user: User = generateMockUser();

    spectator.setInput('users', [user]);

    const selectEl = fixture.debugElement.query(By.css('mat-select'));

    spyOn(spectator.component.onSelectUsers, 'emit');

    selectEl.triggerEventHandler('selectionChange', { value: [user.id] });

    expect(spectator.component.onSelectUsers.emit).toHaveBeenCalledTimes(1);
    expect(spectator.component.onSelectUsers.emit).toHaveBeenCalledWith([user]);
  });
});
