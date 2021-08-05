import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { ApiService } from '@app/core/services';
import { CategoriesLoad, CategoriesLoadSuccess, CategoriesLoadFail } from '@app/core/entities/categories';
import { Category, generateMockCategories } from '@app/core/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { CategoriesEffects } from './categories.effects';

describe('CategoriesEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<Action>;
  let effects: CategoriesEffects;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CategoriesEffects,
        {
          provide: ApiService,
          useValue: {
            getCategories: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [TranslateModule.forRoot()],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(CategoriesEffects);
  });

  describe('CategoriesLoad', () => {
    it('should return an CategoriesLoadSuccess action, with the categories, on success', () => {
      const categories: Category[] = generateMockCategories();
      const action = CategoriesLoad();
      const outcome = CategoriesLoadSuccess({ categories });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: categories });
      const expected = cold('--b', { b: outcome });
      apiService.getCategories = jest.fn(() => response);

      expect(effects.loadCategories$).toBeObservable(expected);
    });

    it('should return an CategoriesLoadFail action, with an error, on failure', () => {
      const action = CategoriesLoad();
      const outcome = CategoriesLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getCategories = jest.fn(() => response);

      expect(effects.loadCategories$).toBeObservable(expected);
    });
  });
});
