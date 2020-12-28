import { RefObjectService } from './../../../../core/services/ref-object.service';
import {CashBooksGridComponent} from './cash-books-grid.component';
import {RouterModule} from '@angular/router';
import {APP_BASE_HREF} from '@angular/common';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {CashBook, generateMockCashBooks} from '@app/core/models';
import {SharedTestModule} from '@app/shared/shared.module';

import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { TranslateModule } from '@ngx-translate/core';

describe('CashBooksGridComponent', () => {

  const createComponent = createComponentFactory({
    component: CashBooksGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      RouterModule.forRoot([]),
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      TranslateModule.forRoot(),
    ],
    providers: [
      {provide: APP_BASE_HREF, useValue : '/' },
      RefObjectService
    ]
  });

  let spectator: Spectator<CashBooksGridComponent>;

  beforeEach(() => spectator = createComponent());

  const cashBooks: CashBook[] = generateMockCashBooks();

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when cashBooks input is set', () => {
    const component = spectator.component;

    spectator.setInput('cashBooks', cashBooks);

    expect(component.displayedColumns).not.toBeUndefined();
    expect(component.dataSource.data).toBe(cashBooks);
  });

  // it('should not set values to table when cashBooks=null', () => {
  //   const component = spectator.component;
  //
  //   spectator.setInput('cashBooks', null);
  //
  //   expect(component.displayedColumns).toBeUndefined();
  //   expect(component.dataSource).toBeUndefined();
  // });

  // it('should set filter value when filter input is set', () => {
  //   const component = spectator.component;
  //   const filter = {search: 'text', refObjectId: 1};
  //
  //   spectator.setInput('cashBooks', cashBooks);
  //   spectator.setInput('filter', filter);
  //
  //   expect(component.dataSource.filter).toBe(filter);
  // });

  // it('should set filter to default value when filter=null', () => {
  //   const component = spectator.component;
  //
  //   spectator.setInput('cashBooks', cashBooks);
  //   spectator.setInput('filter', null);
  //
  //   expect(component.dataSource.filter).toBe('');
  // });
});
