import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { RefObjectService, UtilsService } from '@app/shared/services/local';

import { forkJoin, map, Observable, take } from 'rxjs';
import { AMOUNTS } from '../dashboard.constants';

function isDasboardRefObjectLoaded(refObjectFacadeService: RefObjectService): Observable<boolean> {
  return forkJoin([
    refObjectFacadeService.getRefObjectsAmountsCalculationLoading().pipe(take(1)),
    refObjectFacadeService.getRefObjectAssetsAmountsCalculationLoading().pipe(take(1)),
    refObjectFacadeService.getRefObjectErningsAmountsCalculationLoading().pipe(take(1)),
  ]).pipe(map((values) => values.every((value) => value)));
}

/**
 * 
 * @deprecated
 * @param route 
 * @param state 
 * @param refObjectFacadeService 
 * @param utilsService 
 * @returns 
 */
export const DasboardRefObjectResolver: ResolveFn<boolean> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  refObjectFacadeService = inject(RefObjectService),
  utilsService = inject(UtilsService),
): Observable<boolean> => {
  refObjectFacadeService.clearRefObjectAmountsCalculation();
  const refObjectId = Number(route.paramMap.get('id'));
  const endDate = utilsService.dateToStringOfYearAndMonthAndDay(utilsService.today());
  const startDate = utilsService.dateToStringOfYearAndMonthAndDay(utilsService.startOfYear());
  refObjectFacadeService.loadRefObjectAmountsCalculation(endDate, startDate, AMOUNTS, refObjectId);
  refObjectFacadeService.loadRefObjectAssetsAmountsCalculation(endDate, startDate, refObjectId);
  refObjectFacadeService.loadRefObjectErningsAmountsCalculation(endDate, startDate, refObjectId);
  return isDasboardRefObjectLoaded(refObjectFacadeService);
};
