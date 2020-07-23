import {createAction, props} from '@ngrx/store';
import {Account, RefObject} from '@app/core/models';

export const RefObjLoad = createAction(
  '[RefObjects API] Load RefObjects'
);

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  props<{ refObjects: RefObject[] }>()
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);

export const RefObjectsUpdate = createAction(
  '[RefObjects API] Update RefObjects tree',
  props<{ refObject: RefObject }>()
);

export const CreateRefObject = createAction(
  '[RefObjects API] Create RefObject',
  props<{ refObject: RefObject }>()
);

export const CreateRefObjectSuccess = createAction(
  '[RefObjects API] Created RefObject Successfully',
  props<{ refObject: RefObject }>()
);

export const CreateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: any }>()
);

export const UpdateRefObject = createAction(
  '[RefObjects API] Update RefObject',
  props<{ refObject: RefObject }>()
);

export const UpdateRefObjectSuccess = createAction(
  '[RefObjects API] Updated RefObject Successfully',
  props<{ refObject: RefObject }>()
);

export const UpdateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: any }>()
);

export const DeleteRefObject = createAction(
  '[RefObjects API] Delete RefObject',
  props<{ id: number }>()
);

export const DeleteRefObjectSuccess = createAction(
  '[RefObjects API] Deleted RefObject Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeleteRefObjectFail = createAction(
  '[RefObjects API] Deleted RefObject Failed',
  props<{ error: any }>()
);

export const loadBookingAccounts = createAction(
  '[RefObjects API] Fetch Booking Accounts',
  props<{ refObjectId: number }>()
);

export const loadBookingAccountsSuccess = createAction(
  '[RefObjects API] Fetch Booking Accounts Successfully',
  props<{ refObjectId: number, accounts: Account[]  }>()
);

export const loadBookingAccountsFail = createAction(
  '[RefObjects API] Fetch Booking Accounts Failed',
  props<{ error: any }>()
);

export const batchBookingAccountsLoad = createAction(
  '[RefObjects API] Start Fetching Specific Booking Accounts',
  props<{ refObjects: RefObject[] }>()
);

export const initLoadCommonAccounts = createAction(
  '[RefObjects API] Init Fetch Common Booking Accounts',
);

export const initLoadCommonAccountsSuccess = createAction(
  '[RefObjects API] Init Fetch Common Booking Accounts Successfully',
  props<{ accounts: Account[] }>()
);

export const initLoadCommonAccountsFail = createAction(
  '[RefObjects API] Init Fetch Common Booking Accounts Failed',
  props<{ error: any }>()
);

export const loadCommonAccounts = createAction(
  '[RefObjects API] Fetch Common Booking Accounts',
);

export const loadCommonAccountsSuccess = createAction(
  '[RefObjects API] Fetch Common Booking Accounts Successfully',
  props<{ accounts: Account[] }>()
);

export const loadCommonAccountsFail = createAction(
  '[RefObjects API] Fetch Common Booking Accounts Failed',
  props<{ error: any }>()
);

export const loadBookingAccountsTotals = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals',
  props<{ refObjectId: number, startDate: string; endDate: string; }>()
);

export const loadBookingAccountsTotalsSuccess = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals Successfully',
  props<{ refObjectId: number, startDate: string; endDate: string; totals: {[key: string]: number}  }>()
);

export const loadBookingAccountsTotalsFail = createAction(
  '[RefObjects API] Fetch Booking Accounts Totals Failed',
  props<{ error: any }>()
);

export const loadBalanceSheetsItemsTotals = createAction(
  '[RefObjects API] Fetch Balance Sheet Items Totals',
  props<{ refObjectId: number, startDate: string; endDate: string; }>()
);

export const loadBalanceSheetsItemsTotalsSuccess = createAction(
  '[RefObjects API] Fetch Balance Sheet Items Totals Successfully',
  props<{ refObjectId: number, startDate: string; endDate: string; totals: {[key: string]: number}  }>()
);

export const loadBalanceSheetsItemsTotalsFail = createAction(
  '[RefObjects API] Fetch Balance Sheet Items Totals Failed',
  props<{ error: any }>()
);

export const RefObjLoadAfterBatchSaving = createAction(
  '[RefObjects API] Load RefObjects After Batch RefObjects Saving'
);

export const RefObjActions = {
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
  loadBalanceSheetsItemsTotals,
  loadBalanceSheetsItemsTotalsSuccess,
  loadBalanceSheetsItemsTotalsFail
};
