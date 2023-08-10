import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { CashBooksSelectors } from '@app/store/entities/cashBooks/cashBooks.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getCashBooksState = createSelector(getEntityState, (state: EntityState) => state.cashBooks);

export const getCashBooksAll = createSelector(getCashBooksState, CashBooksSelectors.selectAll);
export const getCashBookById = (id) =>
  createSelector(getCashBooksAll, (cashBooks) => cashBooks.find((cashBook) => cashBook.id === id));
export const getCashBooksIsLoading = createSelector(getCashBooksState, (state) => state.isLoading);
