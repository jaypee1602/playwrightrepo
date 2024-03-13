import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { RefObjectService, UtilsService } from '@app/shared/services/local';

import { Observable, take } from 'rxjs';
import { AMOUNT_WIN } from '../dashboard.constants';

export const DasboardGeneralResolver: ResolveFn<boolean> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  refObjectFacadeService = inject(RefObjectService),
  utilsService = inject(UtilsService),
): Observable<boolean> => {
  const endDate = utilsService.dateToStringOfYearAndMonthAndDay(utilsService.today());
  const startDate = utilsService.dateToStringOfYearAndMonthAndDay(utilsService.startOfYear());
  refObjectFacadeService.loadRefObjectAmountsCalculation(endDate, startDate, AMOUNT_WIN);
  return refObjectFacadeService.getRefObjectsAmountsCalculationLoading().pipe(take(1));
};
