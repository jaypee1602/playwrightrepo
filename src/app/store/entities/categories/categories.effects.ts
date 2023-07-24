import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UtilsService } from '@app/shared/services/local/utils.service';
import { Category } from '@app/shared/models';
import { InformationUnitsApiService } from '@app/shared/services/api';
import { CategoriesActions } from './categories.actions';

@Injectable()
export class CategoriesEffects {
  loadCategories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoriesActions.CategoriesLoad),
      exhaustMap(() => this.informationUnitsApiService.getCategories()),
      map((categories: Category[]) =>
        CategoriesActions.CategoriesLoadSuccess({
          categories: this.utilsService.mapCategories(categories),
        }),
      ),
      catchError((error) => of(CategoriesActions.CategoriesLoadFail({ error }))),
    ),
  );

  constructor(
    private actions$: Actions,
    private informationUnitsApiService: InformationUnitsApiService,
    private utilsService: UtilsService,
  ) {}
}
