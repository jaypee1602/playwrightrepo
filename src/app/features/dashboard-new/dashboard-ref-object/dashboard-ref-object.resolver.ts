import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { RefObjectService, UtilsService } from '@app/core/services';

import { Observable, take } from 'rxjs';
import { AMOUNTS } from '../dashboard.constants';

@Injectable({
  providedIn: 'root',
})
export class DasboardRefObjectResolver implements Resolve<boolean> {
  constructor(private utilsService: UtilsService, private refObjectFacadeService: RefObjectService) {}

  public resolve(route: ActivatedRouteSnapshot): Observable<boolean> {
    this.refObjectFacadeService.clearRefObjectAmountsCalculation();
    const refObjectId = Number(route.paramMap.get('id'));
    const endDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.today());
    const startDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.startOfYear());
    this.loadRefObjectAmounts(endDate, startDate, refObjectId);
    this.loadRefObjectErningsAmounts(endDate, startDate, refObjectId);
    return this.refObjectFacadeService.getRefObjectsAmountsCalculationLoading().pipe(take(1));
  }

  private loadRefObjectAmounts(endDate: string, startDate: string, refObjectId: number): void {
    this.refObjectFacadeService.loadRefObjectAmountsCalculation(endDate, startDate, AMOUNTS, refObjectId);
  }

  private loadRefObjectErningsAmounts(endDate: string, startDate: string, refObjectId: number): void {
    this.refObjectFacadeService.loadRefObjectErningsAmountsCalculation(endDate, startDate, refObjectId);
  }
}
