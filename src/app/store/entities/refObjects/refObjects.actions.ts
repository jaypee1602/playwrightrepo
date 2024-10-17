import { createAction, props } from '@ngrx/store';
import {
  Account,
  RefObject,
  TotalsDescriptor,
  AccountAmountsCalculation,
  RefObjectsAmountsCalculation,
  RefObjectEarningsCalculation,
  RefObjectAssetsCalculation,
} from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';
import { RefObjectAmountTypes } from '@app/features/dashboard/dashboard.constants';

export const RefObjLoad = createAction('[RefObjects API] Load RefObjects');

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  props<{ refObjects: RefObject[] }>(),
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const RefObjectsUpdate = createAction(
  '[RefObjects API] Update RefObjects tree',
  props<{ refObject: RefObject }>(),
);

export const CreateRefObject = createAction(
  '[RefObjects API] Create RefObject',
  props<{ refObject: RefObject }>(),
);

export const CreateRefObjectSuccess = createAction(
  '[RefObjects API] Created RefObject Successfully',
  props<{ refObject: RefObject }>(),
);

export const CreateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdateRefObject = createAction(
  '[RefObjects API] Update RefObject',
  props<{ refObject: RefObject }>(),
);

export const UpdateRefObjectSuccess = createAction(
  '[RefObjects API] Updated RefObject Successfully',
  props<{ refObject: RefObject }>(),
);

export const UpdateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteRefObject = createAction('[RefObjects API] Delete RefObject', props<{ id: number }>());

export const DeleteRefObjectSuccess = createAction(
  '[RefObjects API] Deleted RefObject Successfully',
  props<{ id: number; successMessage: string }>(),
);

export const DeleteRefObjectFail = createAction(
  '[RefObjects API] Deleted RefObject Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const loadBookingAccounts = createAction(
  '[RefObjects API] Fetch Booking Accounts',
  props<{ refObjectId: number }>(),
);

export const loadBookingAccountsSuccess = createAction(
  '[RefObjects API] Fetch Booking Accounts Successfully',
  props<{ refObjectId: number; accounts: Account[] }>(),
);

export const loadBookingAccountsFail = createAction(
  '[RefObjects API] Fetch Booking Accounts Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const getAllSpecificAccounts = createAction(
  '[RefObjects API] Start Fetching Specific Booking Accounts',
);

export const batchBookingAccountsLoad = createAction(
  '[RefObjects API] Fetch Specific Booking Accounts',
  props<{ refObjects: RefObject[] }>(),
);

export const initLoadCommonAccounts = createAction('[RefObjects API] Init Fetch Common Booking Accounts');

export const initLoadCommonAccountsSuccess = createAction(
  '[RefObjects API] Init Fetch Common Booking Accounts Successfully',
  props<{ accounts: Account[] }>(),
);

export const initLoadCommonAccountsFail = createAction(
  '[RefObjects API] Init Fetch Common Booking Accounts Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const loadCommonAccounts = createAction('[RefObjects API] Fetch Common Booking Accounts');

export const loadCommonAccountsSuccess = createAction(
  '[RefObjects API] Fetch Common Booking Accounts Successfully',
  props<{ accounts: Account[] }>(),
);

export const loadCommonAccountsFail = createAction(
  '[RefObjects API] Fetch Common Booking Accounts Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const loadGuvAccounts = createAction(
  '[RefObjects API] Fetch Guv Accounts Totals',
  props<{ refObjectId: number; startDate: string; endDate: string }>(),
);

export const loadGuvAccountsSuccess = createAction(
  '[RefObjects API] Fetch Guv Accounts Totals Successfully',
  props<{
    refObjectId: number;
    startDate: string;
    endDate: string;
    totals: TotalsDescriptor;
  }>(),
);

export const loadGuvAccountsFail = createAction(
  '[RefObjects API] Fetch Guv Accounts Totals Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const loadBookingAccountsTotals = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals',
  props<{ refObjectId: number; startDate: string; endDate: string; accountType: string }>(),
);

export const loadBookingAccountsTotalsSuccess = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals Successfully',
  props<{
    refObjectId: number;
    startDate: string;
    endDate: string;
    totals: AccountAmountsCalculation;
  }>(),
);

export const loadBookingAccountsTotalsFail = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const loadAccountCategories = createAction(
  '[RefObjects API] Fetch Account Categories',
  props<{ refObjectId: number; startDate: string; endDate: string }>(),
);

export const loadAccountCategoriesSuccess = createAction(
  '[RefObjects API] Fetch Account Categories Successfully',
  props<{
    refObjectId: number;
    startDate: string;
    endDate: string;
    totals: TotalsDescriptor[];
  }>(),
);

export const loadAccountCategoriesFail = createAction(
  '[RefObjects API] Fetch Account Categories Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const RefObjLoadAfterBatchSaving = createAction(
  '[RefObjects API] Load RefObjects After Batch RefObjects Saving',
);

export const loadRefObjectAmountsCalculation = createAction(
  '[RefObjects API] Load Amounts By Type',
  props<{
    endDate: string;
    startDate: string;
    refObjectAmountTypes: RefObjectAmountTypes;
    refObjectId?: number;
  }>(),
);

export const LoadRefObjectsAmountsCalculationSuccess = createAction(
  '[RefObjects API] Load Ref Objects Amounts  Success',
  props<{ refObjectsAmountsCalculation: RefObjectsAmountsCalculation[] }>(),
);

export const LoadRefObjectAmountsCalculationSuccess = createAction(
  '[RefObjects API] Load Ref Object Amounts  Success',
  props<{ refObjectAmountsCalculation: RefObjectsAmountsCalculation }>(),
);

export const LoadRefObjecstAmountsCalculationFail = createAction(
  '[RefObjects API] Load Ref Objects Amounts Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadRefObjectErningsAmountsCalculation = createAction(
  '[RefObjects API] Load Ref Object Ernings Amounts',
  props<{
    endDate: string;
    startDate: string;
    refObjectId: number;
  }>(),
);

export const loadRefObjectErningsAmountsCalculationSuccess = createAction(
  '[RefObjects API] Load Ref Object Ernings Amounts Success',
  props<{ refObjectEarningsCalculation: RefObjectEarningsCalculation }>(),
);

export const loadRefObjectErningsAmountsCalculationFail = createAction(
  '[RefObjects API] Load Ref Object Ernings Amounts Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadRefObjectAssetsAmountsCalculation = createAction(
  '[RefObjects API] Load Ref Object Assets Amounts',
  props<{
    endDate: string;
    startDate: string;
    refObjectId: number;
  }>(),
);

export const loadRefObjectAssetsAmountsCalculationSuccess = createAction(
  '[RefObjects API] Load Ref Object Assets Amounts Success',
  props<{ refObjectAssetsAmountsCalculation: RefObjectAssetsCalculation }>(),
);

export const loadRefObjectAssetsAmountsCalculationFail = createAction(
  '[RefObjects API] Load Ref Object Assets Amounts Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const clearRefObjectAmountsCalculation = createAction('[RefObjects API] Clear Ref Object Amounts');

export const RefObjActions = {
  getAllSpecificAccounts,
  batchBookingAccountsLoad,
  initLoadCommonAccounts,
  initLoadCommonAccountsSuccess,
  initLoadCommonAccountsFail,
  loadCommonAccounts,
  loadCommonAccountsSuccess,
  loadCommonAccountsFail,
  loadBookingAccounts,
  loadBookingAccountsSuccess,
  loadBookingAccountsFail,
  RefObjLoad,
  RefObjLoadSuccess,
  RefObjLoadFail,
  RefObjectsUpdate,
  CreateRefObject,
  CreateRefObjectSuccess,
  CreateRefObjectFail,
  UpdateRefObject,
  UpdateRefObjectSuccess,
  UpdateRefObjectFail,
  DeleteRefObject,
  DeleteRefObjectSuccess,
  DeleteRefObjectFail,
  RefObjLoadAfterBatchSaving,
  loadBookingAccountsTotals,
  loadBookingAccountsTotalsSuccess,
  loadBookingAccountsTotalsFail,
  loadAccountCategories,
  loadAccountCategoriesSuccess,
  loadAccountCategoriesFail,
  loadGuvAccounts,
  loadGuvAccountsSuccess,
  loadGuvAccountsFail,
  loadRefObjectAmountsCalculation,
  LoadRefObjectsAmountsCalculationSuccess,
  LoadRefObjectAmountsCalculationSuccess,
  LoadRefObjecstAmountsCalculationFail,
  clearRefObjectAmountsCalculation,
  loadRefObjectErningsAmountsCalculation,
  loadRefObjectErningsAmountsCalculationSuccess,
  loadRefObjectErningsAmountsCalculationFail,
  loadRefObjectAssetsAmountsCalculation,
  loadRefObjectAssetsAmountsCalculationSuccess,
  loadRefObjectAssetsAmountsCalculationFail,
};
