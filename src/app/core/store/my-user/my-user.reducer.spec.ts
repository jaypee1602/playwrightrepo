import { User, generateMockUser } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';
import { initialState, reducer } from './my-user.reducer';
import * as MyUserActions from './my-user.actions';

describe('User Reducer', () => {
  const user: User = generateMockUser();
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('[My User API] Load My User', () => {
    it('should toggle isUserLoading in state', () => {
      const action = MyUserActions.MyUserLoad();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isUserLoading: true,
      });
    });
  });

  describe('[My User API] Loaded My User Successfully', () => {
    it('should load my user to state', () => {
      const action = MyUserActions.MyUserLoadSuccess({ user });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        user,
        isUserLoading: false,
      });
    });
  });

  describe('[My User API] Loaded My User Failed', () => {
    it('should toggle isUserLoading in state on error', () => {
      const action = MyUserActions.MyUserLoadFail({ error });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isUserLoading: false,
      });
    });
  });
});
