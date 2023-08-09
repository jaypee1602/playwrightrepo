import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FinancialAsset, State } from '@app/shared/models';
import { EntityActions } from '@app/store/entities';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { getFinancialAssets } from '@app/store/entities/financialAssets/financial-assets.selectors';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsFacadeService {
  constructor(private store: Store<State>, private financialAssetsApiService: FinancialAssetsApiService) {}

  public loadFinanceAssetsByRefObjectId(refObjectId: number): void {
    this.store.dispatch(EntityActions.FinancialAssetsActions.FinancialAssetsLoad({ refObjectId }));
  }

  public getFinanceAssets(): Observable<FinancialAsset[]> {
    return this.store.select(getFinancialAssets);
  }
}
