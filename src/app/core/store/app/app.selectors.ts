import { createSelector } from '@ngrx/store';
import * as fromCategories from '../categories';
import * as fromRefObjects from '../refObjects';
import { Category} from '../../models/category.model';
import { RefObject } from '../../models/refObject.model';
import { selectCategoriesLoaded } from '../categories/categories.selectors';
import { selectRefObjectsLoaded } from '../refObjects/refObjects.selectors';

// export const selectCategories = (state: fromCategories.CategoriesState) => state.categories;
// export const selectRefObjects = (state: fromRefObjects.RefObjectsState) => state.refObject;

export const selectInitDataLoaded = createSelector(
  selectCategoriesLoaded,
  selectRefObjectsLoaded,
  (categoriesLoaded: boolean, refObjectsLoaded: boolean) => categoriesLoaded && refObjectsLoaded
);
