import {createFeatureSelector, createSelector} from '@ngrx/store';
import {BankAccountingState} from './bank-accounting.reducer';

export const getBankAccountingState = createFeatureSelector<BankAccountingState>(
  'bankAccounting'
);

export const getInfoUnitForPay = createSelector(
  getBankAccountingState,
  state => state.infoUnitForPay
);

export const getIsLoadingInfoUnit = createSelector(
  getBankAccountingState,
  state => state.isLoading
);
