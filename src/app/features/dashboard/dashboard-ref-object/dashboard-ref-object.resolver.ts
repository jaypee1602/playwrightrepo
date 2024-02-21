import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { RefObjectService, UtilsService } from '@app/shared/services/local';

import { forkJoin, map, Observable, take } from 'rxjs';
import { AMOUNTS } from '../dashboard.constants';

@Injectable({
  providedIn: 'root',
})
export class DasboardRefObjectResolver implements Resolve<boolean> {
  constructor(
    private utilsService: UtilsService,
    private refObjectFacadeService: RefObjectService,
  ) {}

  public resolve(route: ActivatedRouteSnapshot): Observable<boolean> {
    this.clearRefObjectAmountsCalculation();
    const refObjectId = Number(route.paramMap.get('id'));
    const endDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.today());
    const startDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.startOfYear());
    this.loadRefObjectAmounts(endDate, startDate, refObjectId);
    this.loadRefObjectAssetsAmounts(endDate, startDate, refObjectId);
    this.loadRefObjectErningsAmounts(endDate, startDate, refObjectId);
    return this.isDasboardRefObjectLoaded();
  }

  private clearRefObjectAmountsCalculation(): void {
    this.refObjectFacadeService.clearRefObjectAmountsCalculation();
  }

  private loadRefObjectAmounts(endDate: string, startDate: string, refObjectId: number): void {
    this.refObjectFacadeService.loadRefObjectAmountsCalculation(endDate, startDate, AMOUNTS, refObjectId);
  }

  private loadRefObjectErningsAmounts(endDate: string, startDate: string, refObjectId: number): void {
    this.refObjectFacadeService.loadRefObjectErningsAmountsCalculation(endDate, startDate, refObjectId);
  }

  private loadRefObjectAssetsAmounts(endDate: string, startDate: string, refObjectId: number): void {
    this.refObjectFacadeService.loadRefObjectAssetsAmountsCalculation(endDate, startDate, refObjectId);
  }

  private isDasboardRefObjectLoaded(): Observable<boolean> {
    return forkJoin([
      this.refObjectFacadeService.getRefObjectsAmountsCalculationLoading().pipe(take(1)),
      this.refObjectFacadeService.getRefObjectAssetsAmountsCalculationLoading().pipe(take(1)),
      this.refObjectFacadeService.getRefObjectErningsAmountsCalculationLoading().pipe(take(1)),
    ]).pipe(map((values) => values.every((value) => value)));
  }
}
