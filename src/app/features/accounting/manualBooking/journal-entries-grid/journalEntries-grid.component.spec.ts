import {JournalEntriesGridComponent} from './journalEntries-grid.component';
import {MatIconModule, MatInputModule, MatTableModule, MatCardModule, MatChipsModule} from '@angular/material';
import {PositionsGridComponent} from '@app/components/positions-grid/positions-grid.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import { UserService } from '@app/core/services/user.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('JournalEntriesGridComponent', () => {

  const createComponent = createComponentFactory({
    component: JournalEntriesGridComponent,
    declarations: [JournalEntriesGridComponent, PositionsGridComponent],
    providers: [UserService],
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      MatTableModule,
      MatInputModule,
      MatIconModule,
      MatCardModule,
      MatChipsModule
    ]
  });

  let spectator: Spectator<JournalEntriesGridComponent>;

  beforeEach(() => spectator = createComponent());

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should not set values to table when journalEntries=null', () => {
    const component = spectator.component;

    spectator.setInput('journalEntries', null);

    expect(component.displayedColumns).toBeUndefined();
    expect(component.dataSource).toBeUndefined();
  });
});
