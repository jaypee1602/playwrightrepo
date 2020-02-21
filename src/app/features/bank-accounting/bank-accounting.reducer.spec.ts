import {reducer, initialState} from './bank-accounting.reducer';
import {
  loadInformationUnit,
  loadInformationUnitSuccess,
  loadInformationUnitFail,
  createTransactionSuccess,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail
} from './bank-accounting.actions';
import {generateMockInfoUnit, InformationUnit} from '@app/core/models';


describe('unifiedProcessView Reducer', () => {

  const infoUnit: InformationUnit = generateMockInfoUnit();
  const cashBookTransaction = {
    bookingText: 'text',
    amount: 100,
    valueDate: '2018-01-02'
  };
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[InformationUnits API] fetch Info unit', () => {
    it('should toggle isLoadingInfoUnit in state', () => {
      const action = loadInformationUnit({id: infoUnit.id});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingInfoUnit: true
      });
    });
  });

  describe('[InformationUnits API] fetch Info unit success', () => {
    it('should toggle isLoadingInfoUnit in state, add infoUnit to state', () => {
      const action = loadInformationUnitSuccess({infoUnitForPay: infoUnit});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        infoUnitForPay: infoUnit,
        isLoadingInfoUnit: false
      });
    });
  });

  describe('[InformationUnits API] fetch Info unit fail', () => {
    it('should toggle isLoadingInfoUnit in state on error', () => {
      const action = loadInformationUnitFail({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingInfoUnit: false
      });
    });
  });

  describe('[CashBook API] create CashBook Transaction success', () => {
    it('should toggle isLoadingTransactions in state, add cashBookTransactions to state', () => {
      const action = createTransactionSuccess({cashBookTransactions: [cashBookTransaction]});;
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        cashBookTransactions: initialState.cashBookTransactions.concat([cashBookTransaction]),
        isLoadingTransactions: false
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction', () => {
    it('should toggle isLoadingTransactions in state', () => {
      const action = loadCashBookTransactions({cashBookId: 1});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingTransactions: true
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction success', () => {
    it('should toggle isLoadingTransactions in state, add cashBookTransactions to state', () => {
      const action = loadCashBookTransactionsSuccess({cashBookTransactions: [cashBookTransaction]});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        cashBookTransactions: [cashBookTransaction],
        isLoadingTransactions: false
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction fail', () => {
    it('should toggle isLoadingTransactions in state on error', () => {
      const action = loadCashBookTransactionsFail({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingTransactions: false
      });
    });
  });
});
