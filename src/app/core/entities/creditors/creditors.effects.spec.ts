import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable} from 'rxjs';
import {CreditorsEffects} from '@app/core/entities/creditors/creditors.effects';
import {ApiService} from '@app/core/services';
import {
  CreditorsLoad,
  CreditorsLoadSuccess,
  CreditorsLoadFail,
  UpsertCreditor,
  UpsertCreditorSuccess,
  UpsertCreditorFail,
  DeleteCreditor,
  DeleteCreditorSuccess,
  DeleteCreditorFail
} from './creditors.actions';
import {generateMockPartner, generateMockPartners} from '@app/core/models/partner.model';


describe('CreditorsEffects', () => {
  let apiService: ApiService;
  let effects: CreditorsEffects;
  let actions$: Observable<any>;

  const error = new Error() as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CreditorsEffects,
        {
          provide: ApiService,
          useValue: {
            getCreditors: jest.fn(),
            upsertCreditor: jest.fn(),
            deleteCreditor: jest.fn()
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(CreditorsEffects);
  });

  describe('loadPartners', () => {
    it('should return an CreditorsLoadSuccess action, with the partners, on success', () => {
      const partners = generateMockPartners() as any;
      const action = CreditorsLoad();
      const outcome = CreditorsLoadSuccess({partners});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: partners});
      const expected = cold('--b', {b: outcome});
      apiService.getCreditors = jest.fn(() => response);

      expect(effects.loadCreditors$).toBeObservable(expected);
    });

    it('should return an CreditorsLoadFail action, with an error, on failure', () => {
      const action = CreditorsLoad();
      const outcome = CreditorsLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getCreditors = jest.fn(() => response);

      expect(effects.loadCreditors$).toBeObservable(expected);
    });
  });

  describe('upsertCreditor', () => {
    it('should return an UpsertCreditorSuccess action, with the partner, on success', () => {
      const partner = generateMockPartner() as any;
      const action = UpsertCreditor({partner});
      const outcome = UpsertCreditorSuccess({partner});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: partner});
      const expected = cold('--b', {b: outcome});
      apiService.upsertCreditor = jest.fn(() => response);

      expect(effects.upsertCreditor$).toBeObservable(expected);
    });

    it('should return an UpsertCreditorFail action, with an error, on failure', () => {
      const partner = generateMockPartner() as any;
      const action = UpsertCreditor({partner});
      const outcome = UpsertCreditorFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.upsertCreditor = jest.fn(() => response);

      expect(effects.upsertCreditor$).toBeObservable(expected);
    });
  });

  describe('deleteCreditor', () => {
    it('should return an DeleteCreditorSuccess action, with the id and message, on success', () => {
      const id = 1;
      const action = DeleteCreditor({id});
      const outcome = DeleteCreditorSuccess({id, successMessage: 'Creditor removed successfully'});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.deleteCreditor = jest.fn(() => response);

      expect(effects.deleteCreditor$).toBeObservable(expected);
    });

    it('should return an DeleteCreditorFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeleteCreditor({id});
      const outcome = DeleteCreditorFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteCreditor = jest.fn(() => response);

      expect(effects.deleteCreditor$).toBeObservable(expected);
    });
  });
});
