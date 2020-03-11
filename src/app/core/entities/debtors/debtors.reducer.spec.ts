import {DebtorsReducer, initialState} from './debtors.reducer';
import {DebtorsActions} from './debtors.actions';
import {generateMockPartner, generateMockPartners} from '@app/core/models';

describe('Debtors Reducer', () => {

  const partners = generateMockPartners() as any;
  const partner = generateMockPartner() as any;
  const updatedDebtor = {
    ...partner,
    name: 'name'
  } as any;
  const id = partner.id;
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = DebtorsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Debtors API] Load Debtors', () => {
    it('should toggle isLoading in state', () => {
      const action = DebtorsActions.DebtorsLoad();
      const result = DebtorsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true
      });
    });
  });

  describe('[Debtors API] Loaded Debtors Successfully', () => {
    it('should load partners to state', () => {
      const action = DebtorsActions.DebtorsLoadSuccess({partners});
      const result = DebtorsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: partners.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item
          }),
          {}
        ),
        ids: partners.map(item => item.id),
        isLoading: false
      });
    });
  });

  describe('[Debtors API] Loaded Debtors Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = DebtorsActions.DebtorsLoadFail({error});
      const result = DebtorsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false
      });
    });
  });

  describe('[Debtors API] Create/Update Debtor Successfully', () => {
    it('should update partner in state', () => {
      const action = DebtorsActions.UpsertDebtorSuccess({partner: updatedDebtor});

      const state = DebtorsReducer(initialState, DebtorsActions.UpsertDebtorSuccess({partner}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner
        },
        ids: [partner.id]
      });

      const result = DebtorsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedDebtor.id]: updatedDebtor
        },
        ids: [...state.ids]
      });
    });
  });

  describe('[Debtors API] Deleted Successfully', () => {
    it('should remove partner from state', () => {
      const action = DebtorsActions.DeleteDebtorSuccess({id, successMessage: 'Debtor removed successfully'});

      const state = DebtorsReducer(initialState, DebtorsActions.UpsertDebtorSuccess({partner}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner
        },
        ids: [partner.id]
      });

      const result = DebtorsReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: []
      });
    });
  });
});
