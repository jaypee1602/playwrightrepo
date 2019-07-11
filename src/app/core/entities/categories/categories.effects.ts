import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { ApiService } from '@app/core/services';
import { CategoriesActions } from './categories.actions';

@Injectable()
export class CategoriesEffects {

  loadCategories$ = createEffect(() => this.actions$.pipe(
    ofType(CategoriesActions.CategoriesLoad),
    exhaustMap(() => this.apiService.getCategories()),
    map(categories => CategoriesActions.CategoriesLoadSuccess( { categories })),
    catchError(error => of(CategoriesActions.CategoriesLoadFail({ error })))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}
