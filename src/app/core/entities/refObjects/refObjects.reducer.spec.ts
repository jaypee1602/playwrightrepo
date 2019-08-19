import {RefObjectsReducer, initialState} from './refObjects.reducer';

describe('RefObject Reducer', () => {
  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = RefObjectsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});
