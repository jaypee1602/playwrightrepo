import { InformationUnit, generateMockInfoUnits, generateMockInfoUnit } from '@app/core/models';
import { Action } from '@ngrx/store';
import { InfoUnitsReducer, initialState } from './infoUnits.reducer';
import { InfoUnitsActions } from './infoUnits.actions';

describe('RefObject Reducer', () => {
  const infoUnits: InformationUnit[] = generateMockInfoUnits();
  const infoUnit: InformationUnit = generateMockInfoUnit();
  const updatedInfoUnit: InformationUnit = {
    ...infoUnit,
    description: 'description',
  };
  const { id } = infoUnit;

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = InfoUnitsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[InformationUnits API] Loaded Successfully', () => {
    it('should load InfoUnits to state', () => {
      const action = InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits });
      const result = InfoUnitsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: infoUnits.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item,
          }),
          {},
        ),
        ids: infoUnits.map((item) => item.id),
      });
    });
  });

  describe('[InformationUnits Entity] Delete', () => {
    it('should remove InfoUnit from state', () => {
      const action = InfoUnitsActions.InfoUnitDelete({ id });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits: [infoUnit] }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [infoUnit.id]: infoUnit,
        },
        ids: [infoUnit.id],
      });

      const result = InfoUnitsReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: [],
        isBumped: false,
      });
    });
  });

  describe('[InformationUnits Entity] Status Bumped', () => {
    it('should toggle isBumped in state', () => {
      const action = InfoUnitsActions.InfoUnitStatusBumped({ infoUnit });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits: [infoUnit] }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [infoUnit.id]: infoUnit,
        },
        ids: [infoUnit.id],
      });

      const result = InfoUnitsReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: [],
        isBumped: true,
      });
    });
  });

  describe('[InformationUnits Entity] InfoUnit Update Success', () => {
    it('should update infoUnit in state', () => {
      const action = InfoUnitsActions.InfoUnitUpdateSuccess({
        infoUnit: updatedInfoUnit,
      });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({ infoUnits: [infoUnit] }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [infoUnit.id]: infoUnit,
        },
        ids: [infoUnit.id],
      });

      const result = InfoUnitsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedInfoUnit.id]: updatedInfoUnit,
        },
        ids: [...state.ids],
        isBumped: false,
      });
    });
  });
});
