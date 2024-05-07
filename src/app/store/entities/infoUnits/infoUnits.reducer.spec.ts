import {
  InformationUnit,
  generateMockInfoUnits,
  generateMockInfoUnit,
  InformationUnitsResponse,
} from '@app/shared/models';
import { Action } from '@ngrx/store';
import { InfoUnitsReducer, initialState } from './infoUnits.reducer';
import { InfoUnitsActions } from './infoUnits.actions';

describe('RefObject Reducer', () => {
  const infoUnits: InformationUnitsResponse = {
    informationUnits: generateMockInfoUnits(),
    pageable: null,
  };
  const infoUnit: InformationUnit = generateMockInfoUnit();
  const updatedInfoUnit: InformationUnit = {
    ...infoUnit,
    description: 'description',
  };
  const { id } = infoUnit;
  const isLast = false;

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
        entities: infoUnits.informationUnits.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item,
          }),
          {},
        ),
        ids: infoUnits.informationUnits.map((item) => item.id),
      });
    });
  });

  describe('[InformationUnits Entity] Delete', () => {
    it('should remove InfoUnit from state', () => {
      const action = InfoUnitsActions.InfoUnitDelete({ id, isLast });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({
          infoUnits: { informationUnits: [infoUnit], pageable: null },
        }),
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
        pagination: null,
      });
    });
  });

  describe('[InformationUnits Entity] Status Bumped', () => {
    it('should toggle isBumped in state', () => {
      const action = InfoUnitsActions.InfoUnitStatusBumped({ infoUnit });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({
          infoUnits: { informationUnits: [infoUnit], pageable: null },
        }),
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
        pagination: null,
      });
    });
  });

  describe('[InformationUnits Entity] InfoUnit Update Success', () => {
    it('should update infoUnit in state', () => {
      const action = InfoUnitsActions.InfoUnitUpdateSuccess({
        infoUnit: updatedInfoUnit,
        hideUPVUpdate: false,
      });

      const state = InfoUnitsReducer(
        initialState,
        InfoUnitsActions.loadInfoUnitsSuccess({
          infoUnits: { informationUnits: [infoUnit], pageable: null },
        }),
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
        selectedInfoUnit: updatedInfoUnit,
        ids: [...state.ids],
        isBumped: false,
        pagination: null,
      });
    });
  });
});
