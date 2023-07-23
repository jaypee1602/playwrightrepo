import { RefObjectService } from '@app/shared/services/local';
import { RouterModule } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CashBook, generateMockCashBooks } from '@app/shared/models';
import { SharedTestModule } from '@app/shared/shared.module';

import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { TranslateModule } from '@ngx-translate/core';
import { CashBooksGridComponent } from './cash-books-grid.component';

describe('CashBooksGridComponent', () => {
  const createComponent = createComponentFactory({
    component: CashBooksGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      RouterModule.forRoot([]),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
      TranslateModule.forRoot(),
    ],
    providers: [{ provide: APP_BASE_HREF, useValue: '/' }, RefObjectService],
  });

  let spectator: Spectator<CashBooksGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  const cashBooks: CashBook[] = generateMockCashBooks();

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should set values to table when cashBooks input is set', () => {
    const { component } = spectator;

    spectator.setInput('cashBooks', cashBooks);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(cashBooks);
  });
});
