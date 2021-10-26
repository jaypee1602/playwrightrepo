import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { MatchingTransactionsGridComponent } from './matching-transactions-grid.component';

describe('MatchingTransactionsGridComponent', () => {
  const createComponent = createComponentFactory({
    component: MatchingTransactionsGridComponent,
    imports: [
      TranslateModule.forRoot(),
      MatTableModule,
      MatSortModule,
      PipesModule,
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
  });

  let spectator: Spectator<MatchingTransactionsGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
