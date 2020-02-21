import {UsersGridComponent} from './users-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockUsers, User} from '@app/core/models';

describe('UsersGridComponent', () => {

  const createComponent = createComponentFactory({
    component: UsersGridComponent,
    imports: [
      MatTableModule,
      MatIconModule
    ]
  });

  let spectator: Spectator<UsersGridComponent>;

  beforeEach(() => spectator = createComponent());

  const users: User[] = generateMockUsers();

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when users input is set', () => {
    const component = spectator.component;

    spectator.setInput('users', users);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(users);
  });

  it('should not set values to table when users=null', () => {
    const component = spectator.component;

    spectator.setInput('users', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });

  it('should set filter value when filter input is set', () => {
    const component = spectator.component;
    const filter = 'some value';

    spectator.setInput('users', users);
    spectator.setInput('filter', filter);

    expect(component.dataSource.filter).toBe(filter);
  });

  it('should set filter to default value when filter=null', () => {
    const component = spectator.component;

    spectator.setInput('users', users);
    spectator.setInput('filter', null);

    expect(component.dataSource.filter).toBe('');
  });
});
