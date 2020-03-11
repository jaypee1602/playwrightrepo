import {CreditorsReducer, initialState} from './creditors.reducer';
import {CreditorsActions} from './creditors.actions';
import {generateMockPartner, generateMockPartners} from '@app/core/models';

describe('Creditors Reducer', () => {

  const partners = generateMockPartners() as any;
  const partner = generateMockPartner() as any;
  const updatedCreditor = {
    ...partner,
    name: 'name'
  } as any;
  const id = partner.id;
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = CreditorsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Creditors API] Load Creditors', () => {
    it('should toggle isLoading in state', () => {
      const action = CreditorsActions.CreditorsLoad();
      const result = CreditorsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true
      });
    });
  });

  describe('[Creditors API] Loaded Creditors Successfully', () => {
    it('should load partners to state', () => {
      const action = CreditorsActions.CreditorsLoadSuccess({partners});
      const result = CreditorsReducer(initialState, action);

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

  describe('[Creditors API] Loaded Creditors Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = CreditorsActions.CreditorsLoadFail({error});
      const result = CreditorsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false
      });
    });
  });

  describe('[Creditors API] Create/Update Creditor Successfully', () => {
    it('should update partner in state', () => {
      const action = CreditorsActions.UpsertCreditorSuccess({partner: updatedCreditor});

      const state = CreditorsReducer(initialState, CreditorsActions.UpsertCreditorSuccess({partner}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner
        },
        ids: [partner.id]
      });

      const result = CreditorsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedCreditor.id]: updatedCreditor
        },
        ids: [...state.ids]
      });
    });
  });

  describe('[Creditors API] Deleted Successfully', () => {
    it('should remove partner from state', () => {
      const action = CreditorsActions.DeleteCreditorSuccess({id, successMessage: 'Creditor removed successfully'});

      const state = CreditorsReducer(initialState, CreditorsActions.UpsertCreditorSuccess({partner}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner
        },
        ids: [partner.id]
      });

      const result = CreditorsReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: []
      });
    });
  });
});
