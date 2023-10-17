import { TranslateModule } from '@ngx-translate/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateMockUsers, User } from '@app/shared/models';
import { UsersGridComponent } from './users-grid.component';

describe('UsersGridComponent', () => {
  const createComponent = createComponentFactory({
    component: UsersGridComponent,
    imports: [MatTableModule, MatIconModule, TranslateModule.forRoot()],
  });

  let spectator: Spectator<UsersGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  const users: User[] = generateMockUsers();

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should set values to table when users input is set', () => {
    const { component } = spectator;

    spectator.setInput('users', users);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(users);
  });

  it('should not set values to table when users=null', () => {
    const { component } = spectator;

    spectator.setInput('users', null);

    expect(component.dataSource).toBeUndefined();
  });

  it('should set filter value when filter input is set', () => {
    const { component } = spectator;
    const filter = 'some value';

    spectator.setInput('users', users);
    spectator.setInput('filter', filter);

    expect(component.dataSource.filter).toBe(filter);
  });

  it('should set filter to default value when filter=null', () => {
    const { component } = spectator;

    spectator.setInput('users', users);
    spectator.setInput('filter', null);

    expect(component.dataSource.filter).toBe('');
  });
});
