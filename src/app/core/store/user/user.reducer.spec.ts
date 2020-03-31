import {initialState} from './user.reducer';
import * as UserActions from './user.actions';
import {User, generateMockUser} from '@app/core/models';
import {reducer} from './user.reducer';

describe('Workspace Reducer', () => {

  const user: User = generateMockUser();
  const error = new Error();

  describe('[My User API] Load My User', () => {
    it('should toggle myUserIsLoading in state', () => {
      const action = UserActions.MyUserLoad();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUserIsLoading: true
      });
    });
  });

  describe('[My User API] Loaded My User Successfully', () => {
    it('should load my user to state', () => {
      const action = UserActions.MyUserLoadSuccess({user});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUser: user,
        myUserIsLoading: false
      });
    });
  });

  describe('[My User API] Loaded My User Failed', () => {
    it('should toggle myUserIsLoading in state on error', () => {
      const action = UserActions.MyUserLoadFail({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUserIsLoading: false
      });
    });
  });
});
