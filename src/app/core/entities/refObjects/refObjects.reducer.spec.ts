import {
  generateMockAccounts,
  generateMockRefObject,
  generateMockRefObjects,
  RefObject,
} from '@app/core/models';
import { RefObjectsReducer, initialState } from './refObjects.reducer';
import {
  loadBookingAccounts,
  loadBookingAccountsSuccess,
  RefObjActions,
} from './refObjects.actions';

describe('RefObject Reducer', () => {
  const refObjects: RefObject[] = generateMockRefObjects();
  const refObject: RefObject = generateMockRefObject();
  const updatedRefObject: RefObject = {
    ...refObject,
    firstName: 'firstName',
    lastName: 'lastName',
  };
  const { id } = refObject;
  const accounts = generateMockAccounts();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = RefObjectsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[RefObjects API] Load RefObjects', () => {
    it('should toggle isLoading in state', () => {
      const action = RefObjActions.RefObjLoad();
      const result = RefObjectsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[RefObjects API] Loaded RefObjects Successfully', () => {
    it('should load refObjects to state', () => {
      const action = RefObjActions.RefObjLoadSuccess({ refObjects });
      const result = RefObjectsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: refObjects.reduce(
          (entityMap, refObj) => ({
            ...entityMap,
            [refObj.id]: refObj,
          }),
          {},
        ),
        ids: refObjects.map((user) => user.id),
        isLoading: false,
      });
    });
  });

  describe('[RefObjects API] Create RefObject && [RefObjects API] Update RefObject && [RefObjects API] Delete RefObject', () => {
    it('should toggle isLoading in state', () => {
      const action =
        RefObjActions.CreateRefObject({ refObject }) ||
        RefObjActions.UpdateRefObject({ refObject }) ||
        RefObjActions.DeleteRefObject({ id });
      const result = RefObjectsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[RefObjects API] Created RefObject Successfully', () => {
    it('should add refObject to state', () => {
      const action = RefObjActions.CreateRefObjectSuccess({ refObject });
      const result = RefObjectsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: {
          [refObject.id]: refObject,
        },
        ids: [refObject.id],
        isLoading: false,
      });
    });
  });

  describe('[RefObjects API] Updated RefObject Successfully', () => {
    it('should update refObject in state', () => {
      const action = RefObjActions.UpdateRefObjectSuccess({
        refObject: updatedRefObject,
      });

      const state = RefObjectsReducer(
        initialState,
        RefObjActions.CreateRefObjectSuccess({ refObject }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [refObject.id]: refObject,
        },
        ids: [refObject.id],
        isLoading: false,
      });

      const result = RefObjectsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedRefObject.id]: updatedRefObject,
        },
        ids: [...state.ids],
        isLoading: false,
      });
    });
  });

  describe('[RefObjects API] Deleted RefObject Successfully', () => {
    it('should remove refObject from state', () => {
      const action = RefObjActions.DeleteRefObjectSuccess({
        id,
        successMessage: 'Reference Object removed successfully',
      });

      const state = RefObjectsReducer(
        initialState,
        RefObjActions.CreateRefObjectSuccess({ refObject }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [refObject.id]: refObject,
        },
        ids: [refObject.id],
        isLoading: false,
      });

      const result = RefObjectsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {},
        ids: [],
        isLoading: false,
      });
    });
  });

  describe('[RefObjects API] Fetch Booking Accounts', () => {
    it('should toggle bookingAccountsLoading in state', () => {
      const state = RefObjectsReducer(
        initialState,
        RefObjActions.CreateRefObjectSuccess({ refObject }),
      );
      const action = loadBookingAccounts({ refObjectId: 1 });
      const result = RefObjectsReducer(state, action);

      expect(result).toEqual({
        ...initialState,
        entities: {
          [refObject.id]: refObject,
        },
        ids: [refObject.id],
        bookingAccountsLoading: true,
      });
    });
  });

  describe('[RefObjects API] Fetch Booking Accounts Successfully', () => {
    it('should add accounts to state', () => {
      const action = loadBookingAccountsSuccess({
        refObjectId: 11565,
        accounts,
      });
      const state = RefObjectsReducer(
        initialState,
        RefObjActions.CreateRefObjectSuccess({ refObject }),
      );
      const result = RefObjectsReducer(state, action);
      const newRefObj = { ...refObject };
      newRefObj.bookingAccounts = accounts;

      expect(result).toEqual({
        ...initialState,
        entities: {
          [refObject.id]: newRefObj,
        },
        ids: [refObject.id],
        bookingAccountsLoading: false,
      });
    });
  });

  describe('[RefObjects API] Load RefObjects After Batch RefObjects Saving', () => {
    it('should toggle isLoading in state', () => {
      const action = RefObjActions.RefObjLoadAfterBatchSaving();
      const result = RefObjectsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });
});
