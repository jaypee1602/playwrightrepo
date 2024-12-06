import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  EntityState,
  PaymentInstance,
  PaymentInstanceTypes,
  PaymentInstanceWithInfoUnit,
} from '@app/shared/models';
import { PaymentInstanceSelectors } from '@app/store/entities/paymentInstance/paymentInstance.reducer';
import { getInfoUnitsAll } from '@app/store/entities/infoUnits';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const paymentInstanceState = createSelector(
  getEntityState,
  (state: EntityState) => state.paymentInstance,
);
export const getPaymentInstanceIsLoading = createSelector(paymentInstanceState, (state) => state.isLoading);

export const getPaymentInstanceAll = createSelector(paymentInstanceState, PaymentInstanceSelectors.selectAll);

export const getPaymentInstancePagination = createSelector(paymentInstanceState, (state) => state.pagination);

export const getPaymentInstanceGroupPagination = (index: number) =>
  createSelector(paymentInstanceState, (state) => {
    return state.groups.pagination[index];
  });

export const getPaymentInstanceGroupDates = createSelector(
  paymentInstanceState,
  (state) => state.groups.dates,
);

export const getPaymentInstanceWithJournalEntryId = (id: number) =>
  createSelector(getPaymentInstanceAll, getInfoUnitsAll, (payments: PaymentInstance[], journalEntryId) => {
    return payments.find((payment: PaymentInstanceWithInfoUnit) =>
      payment.journalEntries.find((journalEntry) => journalEntry.id === id),
    );
  });

export const getPaymentInstancesIsLoading = createSelector(paymentInstanceState, (state) => state.isLoading);

export const getpaymentInstanceById = (id: number) =>
  createSelector(getPaymentInstanceAll, (paymentInstances) =>
    paymentInstances?.find((paymentInstance: PaymentInstance) => paymentInstance.id === id),
  );

export const getpaymentInstanceByInfoUnitId = (id: number, type?: string) =>
  createSelector(
    getPaymentInstanceAll,
    (paymentInstances) => {
      if (type === PaymentInstanceTypes.SCHEDULED) {
        return paymentInstances.filter(
          (paymentInstance: PaymentInstance) =>
            paymentInstance.informationUnitId === id && paymentInstance.type === type,
        );
      }
      if (type === PaymentInstanceTypes.REGULAR) {
        return paymentInstances?.find(
          (paymentInstance: PaymentInstance) =>
            paymentInstance.informationUnitId === id && paymentInstance.type === type,
        );
      }
      return paymentInstances.filter((paymentInstance) => paymentInstance.informationUnitId === id);
    },
    // paymentInstances?.find((paymentInstance) => paymentInstance.informationUnitId === id),
  );

export const getRegularJournalEntriesByInfoUnitId = (id: number) =>
  createSelector(
    getpaymentInstanceByInfoUnitId(id, PaymentInstanceTypes.REGULAR),
    (paymentInstace: PaymentInstance) => paymentInstace?.journalEntries,
  );

export const getSheduledJournalEntriesByInfoUnitId = (id: number) =>
  createSelector(
    getpaymentInstanceByInfoUnitId(id, PaymentInstanceTypes.SCHEDULED),
    (paymentInstaces: PaymentInstance[]) =>
      paymentInstaces.map((paymentInstace) => ({
        journalEntries: paymentInstace.journalEntries,
        executionDateTime: paymentInstace?.executionDate,
        totalDueAmount: paymentInstace?.totalDueAmount,
        paymentInstanceStatus: paymentInstace?.status,
        informationUnitCategory: paymentInstace?.informationUnitCategory,
      })),
  );

export const getPaymentsForApproveAndValidateByInfoUnitId = (id: number) =>
  createSelector(getpaymentInstanceByInfoUnitId(id), (paymentInstaces: PaymentInstance[]) =>
    paymentInstaces.map((paymentInstace) => ({
      journalEntries: paymentInstace.journalEntries,
      executionDateTime: paymentInstace?.executionDate,
      approvedDate: paymentInstace?.approvedDate,
      validatedDate: paymentInstace?.validatedDate,
      dueDate: paymentInstace?.dueDate,
      type: paymentInstace?.type,
      period: paymentInstace?.period,
      partnerId: paymentInstace?.partnerId,
      id: paymentInstace?.id,
      informationUnitCategory: paymentInstace?.informationUnitCategory,
    })),
  );

export const getPaymentInstancesSortedByDueDate = () =>
  createSelector(getPaymentInstanceAll, (paymentInstances: PaymentInstance[]) =>
    paymentInstances
      .filter((paymentInstance) => paymentInstance?.approvedDate)
      .filter((paymentInstance) => !paymentInstance?.paid)
      .sort((a, b) => {
        const dateA = new Date(a.executionDate || a.dueDate);
        const dateB = new Date(b.executionDate || b.dueDate);
        if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) {
          return 0;
        }
        return dateA.getTime() - dateB.getTime();
      })
      .reduce((groups, paymentInstance) => {
        const dueDate = paymentInstance.executionDate || paymentInstance.dueDate;
        const date = dueDate.slice(0, 7);
        if (!groups[date]) {
          // eslint-disable-next-line no-param-reassign
          groups[date] = [];
        }
        groups[date].push(paymentInstance);
        return groups;
      }, {}),
  );
