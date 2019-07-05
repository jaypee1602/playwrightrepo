import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '../../services';
import * as CategoriesActions from '../categories/categories.actions';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { of } from 'rxjs';



@Injectable()
export class CategoriesEffects {

  loadCategories$ = createEffect(() => this.actions$.pipe(
    ofType(CategoriesActions.loadCategories),
    exhaustMap(() => this.apiService.getCategories()),
    map(categories => CategoriesActions.loadCategoriesSuccess( { categories })),
    catchError(error => of(CategoriesActions.loadCategoriesFailure({ error })))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}
