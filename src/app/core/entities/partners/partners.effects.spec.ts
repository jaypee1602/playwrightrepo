import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { PartnersEffects } from '@app/core/entities/partners/partners.effects';
import { ApiService } from '@app/core/services';
import { generateMockPartner, generateMockPartners } from '@app/core/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import {
  PartnersLoad,
  PartnersLoadSuccess,
  PartnersLoadFail,
  UpsertPartner,
  UpsertPartnerSuccess,
  UpsertPartnerFail,
  DeletePartner,
  DeletePartnerSuccess,
  DeletePartnerFail,
} from './partners.actions';

describe('PartnersEffects', () => {
  let apiService: ApiService;
  let effects: PartnersEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PartnersEffects,
        {
          provide: ApiService,
          useValue: {
            getPartners: jest.fn(),
            upsertPartner: jest.fn(),
            deletePartner: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(PartnersEffects);
  });

  describe('loadPartners', () => {
    it('should return an PartnersLoadSuccess action, with the partners, on success', () => {
      const partners = generateMockPartners();
      const action = PartnersLoad();
      const outcome = PartnersLoadSuccess({ partners });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: partners });
      const expected = cold('--b', { b: outcome });
      apiService.getPartners = jest.fn(() => response);

      expect(effects.loadPartners$).toBeObservable(expected);
    });

    it('should return an PartnersLoadFail action, with an error, on failure', () => {
      const action = PartnersLoad();
      const outcome = PartnersLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getPartners = jest.fn(() => response);

      expect(effects.loadPartners$).toBeObservable(expected);
    });
  });

  describe('upsertPartner', () => {
    it('should return an UpsertPartnerSuccess action, with the partner, on success', () => {
      const partner = generateMockPartner();
      const action = UpsertPartner({ partner });
      const outcome = UpsertPartnerSuccess({ partner });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: partner });
      const expected = cold('--b', { b: outcome });
      apiService.upsertPartner = jest.fn(() => response);

      expect(effects.upsertPartner$).toBeObservable(expected);
    });

    it('should return an UpsertPartnerFail action, with an error, on failure', () => {
      const partner = generateMockPartner();
      const action = UpsertPartner({ partner });
      const outcome = UpsertPartnerFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.upsertPartner = jest.fn(() => response);

      expect(effects.upsertPartner$).toBeObservable(expected);
    });
  });

  describe('deletePartner', () => {
    it('should return an DeletePartnerSuccess action, with the id and message, on success', () => {
      const id = 1;
      const action = DeletePartner({ id });
      const outcome = DeletePartnerSuccess({
        id,
        successMessage: 'Partner removed successfully',
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      apiService.deletePartner = jest.fn(() => response);

      expect(effects.deletePartner$).toBeObservable(expected);
    });

    it('should return an DeletePartnerFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeletePartner({ id });
      const outcome = DeletePartnerFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.deletePartner = jest.fn(() => response);

      expect(effects.deletePartner$).toBeObservable(expected);
    });
  });
});
