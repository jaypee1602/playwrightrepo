import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { CategoriesSelectors } from '@app/store/entities/categories/categories.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getCategoriesState = createSelector(getEntityState, (state: EntityState) => state.categories);
export const getCategoriesAll = createSelector(getCategoriesState, CategoriesSelectors.selectAll);
