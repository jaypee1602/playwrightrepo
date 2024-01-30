import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { RefObjectService, UtilsService } from '@app/shared/services/local';

import { Observable, take } from 'rxjs';
import { AMOUNT_WIN } from '../dashboard.constants';

@Injectable({
  providedIn: 'root',
})
export class DasboardGeneralResolver implements Resolve<boolean> {
  constructor(
    private refObjectFacadeService: RefObjectService,
    private utilsService: UtilsService,
  ) {}

  public resolve(): Observable<boolean> {
    const endDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.today());
    const startDate = this.utilsService.dateToStringOfYearAndMonthAndDay(this.utilsService.startOfYear());
    this.loadRefObjectsWinAmount(endDate, startDate);
    return this.refObjectFacadeService.getRefObjectsAmountsCalculationLoading().pipe(take(1));
  }

  private loadRefObjectsWinAmount(endDate: string, startDate: string): void {
    this.refObjectFacadeService.loadRefObjectAmountsCalculation(endDate, startDate, AMOUNT_WIN);
  }
}
