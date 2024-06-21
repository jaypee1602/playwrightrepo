import { createAction, props } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import {
  PaymentInstance,
  PaymentInstanceResponse,
  PaymentsTableFilter,
} from '@app/shared/models/payment.model';
import { JournalEntry } from '@app/shared/models';

export const PaymentInstancesGroupDatesLoad = createAction(
  '[PaymentInstance API] Load PaymentInstances group date',
  props<{ refObjectId: number; status?: string | string[] }>(),
);

export const PaymentInstancesGroupDatesFail = createAction(
  '[PaymentInstance API] PaymentInstances group date Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const PaymentInstancesGroupDatesSuccess = createAction(
  '[PaymentInstance API] PaymentInstances group date Success',
  props<{ dates: string[]; refObjectId: number; status?: string | string[] }>(),
);

export const PaymentInstancesClearState = createAction('[PaymentInstance API] Clear PaymentInstances State');

export const PaymentInstancesLoadByInfoUnitId = createAction(
  '[PaymentInstance API] Load PaymentInstances By InfoUnit Id',
  props<{ informationUnitId: number; status?: string[] }>(),
);

export const PaymentInstancesLoad = createAction('[PaymentInstance API] Load PaymentInstances');

export const PaymentInstancesLoadByRefObjectId = createAction(
  '[PaymentInstance API] Load PaymentInstances By RefObject Id',
  props<{ refObjectId: number; status?: string | string[] }>(),
);

export const PaymentInstancesLoadSuccess = createAction(
  '[PaymentInstance API] Loaded PaymentInstances Successfully',
  props<{ paymentInstances: PaymentInstance[] }>(),
);

export const PaymentInstancesLoadFail = createAction(
  '[PaymentInstance API] Loaded PaymentInstances Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const AddPaymentInstancesInList = createAction(
  '[PaymentInstance API] Add PaymentInstances in list',
  props<{ params: PaymentsTableFilter; index: number }>(),
);

export const AddPaymentInstancesInListSuccess = createAction(
  '[PaymentInstance API] Add payment Instance in list Successfully',
  props<{ paymentInstancesResponse: PaymentInstanceResponse; index: number }>(),
);

export const AddPaymentInstancesInListFail = createAction(
  '[PaymentInstance API] Add payment Instances in list Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const PaymentInstancesLoadPagination = createAction(
  '[PaymentInstance API] Load PaymentInstances pagination',
  props<{ params: PaymentsTableFilter }>(),
);

export const PaymentInstancesLoadPaginationSuccess = createAction(
  '[PaymentInstance API] Loaded PaymentInstances pagination Successfully',
  props<{ paymentInstancesResponse: PaymentInstanceResponse }>(),
);

export const PaymentInstancesAddNewDataSuccess = createAction(
  '[PaymentInstance API] Add PaymentInstances  Successfully',
  props<{ paymentInstancesResponse: PaymentInstanceResponse }>(),
);

export const PaymentInstancesLoadPaginationFail = createAction(
  '[PaymentInstance API] Loaded PaymentInstances Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateScheduledPaymentInstance = createAction(
  '[PaymentInstance API] Create Scheduled PaymentInstance',
  props<{ informationUnitId: number; paymentInstance: PaymentInstance }>(),
);

export const CreateScheduledPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Create Scheduled PaymentInstance Success',
  props<{ paymentInstances: PaymentInstance[]; infoUnitId: number }>(),
);

export const CreateScheduledPaymentInstanceFail = createAction(
  '[PaymentInstance API] Create Scheduled PaymentInstance Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateRegularPaymentInstance = createAction(
  '[PaymentInstance API] Create Regular PaymentInstance',
  props<{
    informationUnitId: number;
    journalEntries: { journalEntriesToCreate: JournalEntry[]; journalEntriesToUpdate: JournalEntry[] };
  }>(),
);

export const CreateRegularPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Create Regular PaymentInstance Success',
  props<{ paymentInstance: PaymentInstance; infoUnitId: number }>(),
);

export const CreateRegularPaymentInstanceFail = createAction(
  '[PaymentInstance API] Create Regular PaymentInstance Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdatePaymentInstance = createAction(
  '[PaymentInstance API] Update PaymentInstance',
  props<{
    paymentInstanceId: number;
    journalEntries: JournalEntry[];
    isbookingsReview?: boolean;
    dontFetchPaymentInstances: boolean;
  }>(),
);

export const UpdateScheduledPaymentInstance = createAction(
  '[PaymentInstance API] Update Scheduled PaymentInstance',
  props<{ journalEntries: JournalEntry[]; journalEntriesToDelete: JournalEntry[] }>(),
);

export const UpdateScheduledPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Update Scheduled PaymentInstance Success',
  props<{ paymentInstances: PaymentInstance[]; successMessage?: string }>(),
);

export const UpdatePaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Update PaymentInstance Success',
  props<{ paymentInstance: PaymentInstance; successMessage?: string; dontFetchPaymentInstances: boolean }>(),
);

export const UpdatePaymentInstanceFail = createAction(
  '[PaymentInstance API] Update PaymentInstance Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const DeletePaymentInstance = createAction(
  '[PaymentInstance API] Delete PaymentInstance',
  props<{ paymentInstanceId: number[]; infoUnitId: number; deleteAll: boolean }>(),
);

export const RemovePaymentInstances = createAction(
  '[PaymentInstance API] Remove PaymentInstance',
  props<{ paymentInstances: PaymentInstance[] }>(),
);

export const DeletePaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Delete PaymentInstance Success',
  props<{ paymentInstanceId: number[]; infoUnitId?: number; deleteAll?: boolean }>(),
);

export const DeletePaymentInstanceFail = createAction(
  '[PaymentInstance API] Delete PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteScheduledPaymentInstances = createAction(
  '[PaymentInstance API] Delete Scheduled PaymentInstance',
  props<{ paymentInstanceId: number[]; infoUnitId: number; deleteAll: boolean }>(),
);
export const DeleteScheduledPaymentInstancesSuccess = createAction(
  '[PaymentInstance API] Delete PaymentInstance Success',
  props<{ paymentInstanceId: number[]; infoUnitId: number; deleteAll: boolean }>(),
);

export const DeleteScheduledPaymentInstancesFail = createAction(
  '[PaymentInstance API] Delete PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeletePaymentInstanceJournalEntry = createAction(
  '[PaymentInstance API] Delete PaymentInstance JournalEntry',
  props<{ paymentInstanceId: number; JournalEntryId: number; infoUnitId: number }>(),
);

export const DeletePaymentInstanceJournalEntrySuccess = createAction(
  '[PaymentInstance API] Delete PaymentInstance JournalEntry Success',
  props<{
    successMessage?: string;
    paymentInstanceId?: number;
    paymentInstance: PaymentInstance | null;
    infoUnitId: number;
  }>(),
);

export const DeletePaymentInstanceJournalEntryFail = createAction(
  '[PaymentInstance API] Delete PaymentInstance JournalEntry Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const ValidatePaymentInstance = createAction(
  '[PaymentInstance API] Validate PaymentInstance',
  props<{ paymentInstanceId: number[] }>(),
);

export const ValidatePaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Validate PaymentInstance Success',
  props<{ successMessage?: string; paymentInstances: PaymentInstance[] }>(),
);

export const ValidatePaymentInstanceFail = createAction(
  '[PaymentInstance API] Validate PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const RevokeValidatePaymentInstance = createAction(
  '[PaymentInstance API] Revoke Validate PaymentInstance',
  props<{ paymentInstanceId: number[] }>(),
);

export const RevokeValidatePaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Revoke Validate PaymentInstance Success',
  props<{ successMessage?: string; paymentInstances: PaymentInstance[] }>(),
);

export const RevokeValidatePaymentInstanceFail = createAction(
  '[PaymentInstance API] Revoke Validate PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const RevokeApprovalPaymentInstance = createAction(
  '[PaymentInstance API] Revoke Approval PaymentInstance',
  props<{ paymentInstanceId: number[]; i: number }>(),
);

export const RevokeApprovalPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Revoke Approval PaymentInstance Success',
  props<{ successMessage?: string; paymentInstances: PaymentInstance[]; i: number }>(),
);

export const RevokeApprovalPaymentInstanceFail = createAction(
  '[PaymentInstance API] Revoke Approval PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const ApprovePaymentInstance = createAction(
  '[PaymentInstance API] Approve PaymentInstance',
  props<{ paymentInstanceId: number[] }>(),
);

export const ApprovePaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Approve PaymentInstance Success',
  props<{ successMessage?: string; paymentInstances: PaymentInstance[] }>(),
);

export const ApprovePaymentInstanceFail = createAction(
  '[PaymentInstance API] Approve PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const PayPaymentInstance = createAction(
  '[PaymentInstance API] Pay PaymentInstance',
  props<{ paymentInstanceId: number; i: number }>(),
);

export const PayPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Pay PaymentInstance Success',
  props<{ successMessage?: string; paymentInstance: PaymentInstance; i: number }>(),
);

export const PayPaymentInstanceFail = createAction(
  '[PaymentInstance API] Pay PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const NotPayPaymentInstance = createAction(
  '[PaymentInstance API] Not Pay PaymentInstance',
  props<{ paymentInstanceId: number | string }>(),
);

export const NotPayPaymentInstanceSuccess = createAction(
  '[PaymentInstance API] Not Pay PaymentInstance Success',
  props<{ successMessage?: string; paymentInstance: PaymentInstance }>(),
);

export const NotPayPaymentInstanceFail = createAction(
  '[PaymentInstance API] Not Pay PaymentInstance Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const PaymentInstanceActions = {
  PaymentInstancesLoadPagination,
  PaymentInstancesAddNewDataSuccess,
  PaymentInstancesLoadPaginationSuccess,
  PaymentInstancesLoadPaginationFail,
  RemovePaymentInstances,
  AddPaymentInstancesInList,
  AddPaymentInstancesInListSuccess,
  AddPaymentInstancesInListFail,
  PaymentInstancesGroupDatesLoad,
  PaymentInstancesGroupDatesSuccess,
  PaymentInstancesGroupDatesFail,
  PaymentInstancesLoad,
  PaymentInstancesLoadByInfoUnitId,
  PaymentInstancesLoadByRefObjectId,
  PaymentInstancesLoadSuccess,
  PaymentInstancesLoadFail,
  CreateScheduledPaymentInstance,
  CreateScheduledPaymentInstanceSuccess,
  CreateScheduledPaymentInstanceFail,
  CreateRegularPaymentInstance,
  CreateRegularPaymentInstanceSuccess,
  CreateRegularPaymentInstanceFail,
  UpdatePaymentInstance,
  UpdateScheduledPaymentInstance,
  UpdatePaymentInstanceSuccess,
  UpdateScheduledPaymentInstanceSuccess,
  UpdatePaymentInstanceFail,
  DeletePaymentInstanceJournalEntry,
  DeletePaymentInstanceJournalEntrySuccess,
  DeletePaymentInstanceJournalEntryFail,
  DeletePaymentInstance,
  DeletePaymentInstanceSuccess,
  DeleteScheduledPaymentInstancesFail,
  DeleteScheduledPaymentInstances,
  DeleteScheduledPaymentInstancesSuccess,
  DeletePaymentInstanceFail,
  ValidatePaymentInstance,
  ValidatePaymentInstanceSuccess,
  ValidatePaymentInstanceFail,
  RevokeValidatePaymentInstance,
  RevokeValidatePaymentInstanceSuccess,
  RevokeValidatePaymentInstanceFail,
  ApprovePaymentInstance,
  ApprovePaymentInstanceSuccess,
  ApprovePaymentInstanceFail,
  RevokeApprovalPaymentInstance,
  RevokeApprovalPaymentInstanceSuccess,
  RevokeApprovalPaymentInstanceFail,
  PayPaymentInstance,
  PayPaymentInstanceSuccess,
  PayPaymentInstanceFail,
  PaymentInstancesClearState,
  NotPayPaymentInstance,
  NotPayPaymentInstanceSuccess,
  NotPayPaymentInstanceFail,
};
