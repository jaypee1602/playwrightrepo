import {UsersReducer, initialState} from './users.reducer';
import {UsersActions} from './users.actions';
import {User, generateMockUsers, generateMockUser, generateMockUserRights} from '@app/core/models';

describe('Users Reducer', () => {

  const users = generateMockUsers();
  const usersRights = generateMockUserRights();
  const user: User = generateMockUser();
  const updatedUser: User = {
    ...user,
    username: 'username'
  };
  const id = user.id;
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = UsersReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Users API] Load Users', () => {
    it('should toggle isLoading in state', () => {
      const action = UsersActions.UsersLoad();
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true
      });
    });
  });

  describe('[Users API] Load Users Success', () => {
    it('should load users to state', () => {
      const action = UsersActions.UsersLoadSuccess({users});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: users.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item
          }),
          {}
        ),
        ids: users.map(item => item.id),
        isLoading: false
      });
    });
  });

  describe('[Users API] Load Users Fail', () => {
    it('should toggle isLoading in state on error', () => {
      const action = UsersActions.UsersLoadFail({error});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false
      });
    });
  });

  describe('[Users API] Create/Update User Successfully', () => {
    it('should update user in state', () => {
      const action = UsersActions.UpsertUserSuccess({user: updatedUser});

      const state = UsersReducer(initialState, UsersActions.UpsertUserSuccess({user}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [user.id]: user
        },
        ids: [user.id]
      });

      const result = UsersReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedUser.id]: updatedUser
        },
        ids: [...state.ids]
      });
    });
  });

  describe('[Users API] Update User Rights Successfully', () => {
    it('should update users rights in state', () => {
      const action = UsersActions.BatchUsersRightsUpdateSuccess({rightsForUsers: usersRights});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        usersRights,
        isRightsLoading: false
      });
    });
  });

  describe('[Users API] Deleted Successfully', () => {
    it('should remove user from state', () => {
      const action = UsersActions.DeleteUserSuccess({id, successMessage: 'User removed successfully'});

      const state = UsersReducer(initialState, UsersActions.UpsertUserSuccess({user}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [user.id]: user
        },
        ids: [user.id]
      });

      const result = UsersReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: []
      });
    });
  });

  describe('[My User API] Load', () => {
    it('should toggle myUserIsLoading in state', () => {
      const action = UsersActions.MyUserLoad();
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUserIsLoading: true
      });
    });
  });

  describe('[My User API] Users Rights Load', () => {
    it('should toggle isRightsLoading in state', () => {
      const action = UsersActions.BatchUsersRightsLoad({ users });
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isRightsLoading: true
      });
    });
  });

  describe('[My User API] Loaded Successfully', () => {
    it('should load my user to state', () => {
      const action = UsersActions.MyUserLoadSuccess({user});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUser: user,
        myUserIsLoading: false
      });
    });
  });

  describe('[My User API] Loaded Users Rights Successfully', () => {
    it('should load my user rights to state', () => {
      const action = UsersActions.BatchUsersRightsLoadSuccess({rightsForUsers: usersRights});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        usersRights,
        isRightsLoading: false
      });
    });
  });

  describe('[My User API] Loaded Failed', () => {
    it('should toggle myUserIsLoading in state on error', () => {
      const action = UsersActions.MyUserLoadFail({error});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        myUserIsLoading: false
      });
    });
  });

  describe('[My User API] Loaded Users Rights Failed', () => {
    it('should toggle isRightsLoading in state on error', () => {
      const action = UsersActions.BatchUsersRightsLoadFail({error});
      const result = UsersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        usersRights: [],
        isRightsLoading: false
      });
    });
  });

});
