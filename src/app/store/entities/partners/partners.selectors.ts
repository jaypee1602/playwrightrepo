import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState, PartnerType } from '@app/shared/models';
import { PartnersSelectors } from '@app/store/entities/partners/partners.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getPartnersState = createSelector(getEntityState, (state: EntityState) => state.partners);

export const getPartnersAll = createSelector(getPartnersState, PartnersSelectors.selectAll);

export const getCreditorsAll = createSelector(getPartnersAll, (partners) =>
  partners.filter((item) => item.type === PartnerType.creditor),
);

export const getDebtorsAll = createSelector(getPartnersAll, (partners) =>
  partners.filter((item) => item.type === PartnerType.debtor),
);

export const getPartnersIsLoading = createSelector(getPartnersState, (state) => state.isLoading);

export const getPartnersNameExists = ({ name, id }) =>
  createSelector(
    getPartnersAll,
    (partners) =>
      !!partners.find(
        (partner) =>
          partner.company &&
          name &&
          partner.company.toLowerCase() === name.toLowerCase() &&
          partner.id !== id,
      ),
  );
