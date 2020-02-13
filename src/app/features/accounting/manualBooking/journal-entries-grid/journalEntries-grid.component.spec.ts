import {JournalEntriesGridComponent} from './journalEntries-grid.component';
import {MatIconModule, MatInputModule, MatTableModule, MatCardModule} from '@angular/material';
import {PositionsGridComponent} from '../positions-grid/positions-grid.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockJournalEntries} from '@app/core/models';

describe('JournalEntriesGridComponent', () => {

  const createComponent = createComponentFactory({
    component: JournalEntriesGridComponent,
    declarations: [JournalEntriesGridComponent, PositionsGridComponent],
    imports: [
      MatTableModule,
      MatInputModule,
      MatIconModule,
      MatCardModule
    ]
  });

  let spectator: Spectator<JournalEntriesGridComponent>;

  beforeEach(() => spectator = createComponent());

  const journalEntries = generateMockJournalEntries();

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when journalEntries input is set', () => {
    const component = spectator.component;
    spectator.setInput('journalEntries', journalEntries);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(journalEntries);
  });

  it('should not set values to table when journalEntries=null', () => {
    const component = spectator.component;

    spectator.setInput('journalEntries', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });
});
