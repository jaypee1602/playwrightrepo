import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { By } from '@angular/platform-browser';
import { generateMockUser, User } from '@app/shared/models';
import { UsersSelectComponent } from './users-select.component';

describe('UsersSelectComponent', () => {
  const createComponent = createComponentFactory({
    component: UsersSelectComponent,
    imports: [BrowserAnimationsModule, MatSelectModule, MatProgressSpinnerModule],
  });

  let spectator: Spectator<UsersSelectComponent>;

  beforeEach(() => {
    spectator = createComponent({
      props: { multiple: true },
    });
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should emit selectUsers event on select', () => {
    const { fixture } = spectator;
    const user: User = generateMockUser();

    spectator.setInput('users', [user]);

    const selectEl = fixture.debugElement.query(By.css('mat-select'));

    jest.spyOn(spectator.component.selectUsers, 'emit');

    selectEl.triggerEventHandler('selectionChange', { value: [user.id] });

    expect(spectator.component.selectUsers.emit).toHaveBeenCalledTimes(1);
    expect(spectator.component.selectUsers.emit).toHaveBeenCalledWith([user]);
  });
});
