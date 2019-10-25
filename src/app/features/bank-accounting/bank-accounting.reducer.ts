import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './bank-accounting.actions';
import {InformationUnit} from '@app/core/models';

export interface BankAccountingState {
  infoUnitForPay: InformationUnit | null;
  isLoading: boolean;
}

export const initialState: BankAccountingState = {
  infoUnitForPay: null,
  isLoading: false,
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.loadInformationUnit, state => ({...state, isLoading: true})),
  on(actions.loadInformationUnitSuccess, (state, {infoUnitForPay}) => ({...state, infoUnitForPay, isLoading: false})),
  on(actions.loadInformationUnitFail, state => ({...state, isLoading: false})),
);

export function reducer(state: BankAccountingState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
