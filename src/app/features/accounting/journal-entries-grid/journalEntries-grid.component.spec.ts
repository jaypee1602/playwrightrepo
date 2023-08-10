import { PositionsGridComponent } from '@app/shared/components/positions-grid/positions-grid.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { UserService } from '@app/shared/services/local/user.service';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { JournalEntriesGridComponent } from './journalEntries-grid.component';

describe('JournalEntriesGridComponent', () => {
  const createComponent = createComponentFactory({
    component: JournalEntriesGridComponent,
    declarations: [JournalEntriesGridComponent, PositionsGridComponent],
    providers: [UserService],
    imports: [
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      NoopAnimationsModule,
    ],
  });

  let spectator: Spectator<JournalEntriesGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
