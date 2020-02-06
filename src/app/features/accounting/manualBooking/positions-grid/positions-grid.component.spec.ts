import {PositionsGridComponent} from './positions-grid.component';
import {MatIconModule, MatTableModule} from '@angular/material';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {Position} from '@app/core/models';

describe('PositionsGridComponent', () => {

  const createComponent = createComponentFactory({
    component: PositionsGridComponent,
    declarations: [PositionsGridComponent],
    imports: [
      MatTableModule,
      MatIconModule
    ]
  });

  let spectator: Spectator<PositionsGridComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when positions input is set', () => {
    const component = spectator.component;

    const position: Partial<Position>[] = [{
      amount: 111,
      id: 1
    }];

    spectator.setInput('positions', position);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(position);
  });

  it('should not set values to table when positions=null', () => {
    const component = spectator.component;

    spectator.setInput('positions', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });
});
