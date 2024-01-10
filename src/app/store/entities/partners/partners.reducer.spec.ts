import { generateMockPartner, generateMockPartners } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { PartnersReducer, initialState } from './partners.reducer';
import { PartnersActions } from './partners.actions';

describe('Partners Reducer', () => {
  const partners = generateMockPartners();
  const partner = generateMockPartner();
  const updatedPartner = {
    ...partner,
    name: 'name',
  };
  const { id } = partner;
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = PartnersReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Partners API] Load Partners', () => {
    it('should toggle isLoading in state', () => {
      const action = PartnersActions.PartnersLoad();
      const result = PartnersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[Partners API] Loaded Partners Successfully', () => {
    it('should load partners to state', () => {
      const action = PartnersActions.PartnersLoadSuccess({ partners });
      const result = PartnersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: partners.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item,
          }),
          {},
        ),
        ids: partners.map((item) => item.id),
        isLoading: false,
      });
    });
  });

  describe('[Partners API] Loaded Partners Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = PartnersActions.PartnersLoadFail({ error });
      const result = PartnersReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false,
      });
    });
  });

  describe('[Partners API] Create/Update Partner Successfully', () => {
    it('should update partner in state', () => {
      const action = PartnersActions.UpsertPartnerSuccess({
        partner: updatedPartner,
      });

      const state = PartnersReducer(initialState, PartnersActions.UpsertPartnerSuccess({ partner }));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner,
        },
        ids: [partner.id],
      });

      const result = PartnersReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedPartner.id]: updatedPartner,
        },
        ids: [...state.ids],
      });
    });
  });

  describe('[Partners API] Deleted Successfully', () => {
    it('should remove partner from state', () => {
      const action = PartnersActions.DeletePartnerSuccess({
        id,
        successMessage: 'views.notifications.partners.deleted',
      });

      const state = PartnersReducer(initialState, PartnersActions.UpsertPartnerSuccess({ partner }));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [partner.id]: partner,
        },
        ids: [partner.id],
      });

      const result = PartnersReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: [],
      });
    });
  });
});
