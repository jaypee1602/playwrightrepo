import { Injectable } from '@angular/core';
import { RefObjectService } from '@app/shared/services/local';

@Injectable({
    providedIn: 'root'
})
export class DashboardRefObjectDataService {

    refObjectWinAmount$ = this.refObjectService.getRefObjectWinAmount();
    refObjectCostAmount$ = this.refObjectService.getRefObjectCostAmount();
    refObjectRevenueAmount$ = this.refObjectService.getRefObjectRevenueAmount();
    isRefObjectAmountLoading$ = this.refObjectService.getRefObjectsAmountsCalculationLoading();

    constructor(
        private refObjectService: RefObjectService
    ) { }

}