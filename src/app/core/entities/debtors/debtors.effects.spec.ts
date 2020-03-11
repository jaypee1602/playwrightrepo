import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable} from 'rxjs';
import {DebtorsEffects} from '@app/core/entities/debtors/debtors.effects';
import {ApiService} from '@app/core/services';
import {
  DebtorsLoad,
  DebtorsLoadSuccess,
  DebtorsLoadFail,
  UpsertDebtor,
  UpsertDebtorSuccess,
  UpsertDebtorFail,
  DeleteDebtor,
  DeleteDebtorSuccess,
  DeleteDebtorFail
} from './debtors.actions';
import {generateMockPartner, generateMockPartners} from '@app/core/models/partner.model';


describe('DebtorsEffects', () => {
  let apiService: ApiService;
  let effects: DebtorsEffects;
  let actions$: Observable<any>;

  const error = new Error() as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DebtorsEffects,
        {
          provide: ApiService,
          useValue: {
            getDebtors: jest.fn(),
            upsertDebtor: jest.fn(),
            deleteDebtor: jest.fn()
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(DebtorsEffects);
  });

  describe('loadPartners', () => {
    it('should return an DebtorsLoadSuccess action, with the partners, on success', () => {
      const partners = generateMockPartners() as any;
      const action = DebtorsLoad();
      const outcome = DebtorsLoadSuccess({partners});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: partners});
      const expected = cold('--b', {b: outcome});
      apiService.getDebtors = jest.fn(() => response);

      expect(effects.loadDebtors$).toBeObservable(expected);
    });

    it('should return an DebtorsLoadFail action, with an error, on failure', () => {
      const action = DebtorsLoad();
      const outcome = DebtorsLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getDebtors = jest.fn(() => response);

      expect(effects.loadDebtors$).toBeObservable(expected);
    });
  });

  describe('upsertDebtor', () => {
    it('should return an UpsertDebtorSuccess action, with the partner, on success', () => {
      const partner = generateMockPartner() as any;
      const action = UpsertDebtor({partner});
      const outcome = UpsertDebtorSuccess({partner});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: partner});
      const expected = cold('--b', {b: outcome});
      apiService.upsertDebtor = jest.fn(() => response);

      expect(effects.upsertDebtor$).toBeObservable(expected);
    });

    it('should return an UpsertDebtorFail action, with an error, on failure', () => {
      const partner = generateMockPartner() as any;
      const action = UpsertDebtor({partner});
      const outcome = UpsertDebtorFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.upsertDebtor = jest.fn(() => response);

      expect(effects.upsertDebtor$).toBeObservable(expected);
    });
  });

  describe('deleteDebtor', () => {
    it('should return an DeleteDebtorSuccess action, with the id and message, on success', () => {
      const id = 1;
      const action = DeleteDebtor({id});
      const outcome = DeleteDebtorSuccess({id, successMessage: 'Debtor removed successfully'});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.deleteDebtor = jest.fn(() => response);

      expect(effects.deleteDebtor$).toBeObservable(expected);
    });

    it('should return an DeleteDebtorFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeleteDebtor({id});
      const outcome = DeleteDebtorFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteDebtor = jest.fn(() => response);

      expect(effects.deleteDebtor$).toBeObservable(expected);
    });
  });
});
