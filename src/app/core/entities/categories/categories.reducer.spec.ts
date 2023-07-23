import { Category, generateMockCategories } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { CategoriesReducer, initialState } from './categories.reducer';
import { CategoriesActions } from './categories.actions';

describe('Categories Reducer', () => {
  const categories: Category[] = generateMockCategories();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = CategoriesReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Categories API] Load Categories Success', () => {
    it('should load categories to state', () => {
      const action = CategoriesActions.CategoriesLoadSuccess({ categories });
      const result = CategoriesReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: categories.reduce(
          (entityMap, category) => ({
            ...entityMap,
            [category.name]: category,
          }),
          {},
        ),
        ids: categories.map((item) => item.name),
      });
    });
  });
});
