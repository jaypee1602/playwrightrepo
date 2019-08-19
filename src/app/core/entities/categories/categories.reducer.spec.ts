import {CategoriesReducer, initialState} from './categories.reducer';

describe('Categories Reducer', () => {
  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = CategoriesReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});
