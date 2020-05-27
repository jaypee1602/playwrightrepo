import {reducer, initialState} from './bank-accounting.reducer';
import {
  loadInformationUnits,
  loadInformationUnitsSuccess,
  loadInformationUnitsFail,
  createTransactionSuccess,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail
} from './bank-accounting.actions';


describe('bankAccountingReducer Reducer', () => {

  const infoUnitsIds = [1, 2];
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

  describe('[InformationUnits API] Fetch Info Units', () => {
    it('should toggle isLoadingInfoUnits in state', () => {
      const action = loadInformationUnits();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingInfoUnits: true
      });
    });
  });

  describe('[InformationUnits API] Fetch Info Units Success', () => {
    it('should toggle isLoadingInfoUnits in state, add infoUnits to state', () => {
      const action = loadInformationUnitsSuccess({infoUnitsIds});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        infoUnitsIds,
        isLoadingInfoUnits: false
      });
    });
  });

  describe('[InformationUnits API] Fetch Info Units Fail', () => {
    it('should toggle isLoadingInfoUnits in state on error', () => {
      const action = loadInformationUnitsFail({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingInfoUnits: false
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
