import { Injectable } from '@angular/core';
import { FinancialAsset, FinancialAssetsBatchIds, State } from '@app/shared/models';
import {
  ArchiveFinancialAsset,
  CreateFinancialAsset,
  DeleteFinancialAssetImage,
  FetchBatchFinancialAssets,
  FetchFinancialAssets,
  UpdateFinancialAsset,
} from '@app/store/entities/financialAssets';
import {
  getFinancialAssets,
  selectFinAssetAfterUpdate,
  selectFinancialAssetsLoadingState,
} from '@app/store/entities/financialAssets/financial-assets.selectors';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsFacadeService {
  constructor(private store: Store<State>) {}

  public getFinanceAssets(): Observable<FinancialAsset[]> {
    return this.store.select(getFinancialAssets);
  }

  public getFinanceAssetsLoadingState(): Observable<boolean> {
    return this.store.select(selectFinancialAssetsLoadingState);
  }

  public getFinAssetAfterUpdate(): Observable<FinancialAsset> {
    return this.store.select(selectFinAssetAfterUpdate);
  }

  public fetchFinancialAssets(refObjectId?: number, archived?: boolean, useLoading = true): void {
    this.store.dispatch(FetchFinancialAssets({ refObjectId, archived, useLoading }));
  }

  public fetchBatchFinancialAssets(batchIds: FinancialAssetsBatchIds[]): void {
    this.store.dispatch(FetchBatchFinancialAssets({ batchIds }));
  }

  public createFinancialAsset(financialAsset: FinancialAsset, refObjectId: number): void {
    this.store.dispatch(CreateFinancialAsset({ financialAsset, refObjectId }));
  }

  public deleteProfilePicture(financialAssetId: number): void {
    this.store.dispatch(DeleteFinancialAssetImage({ financialAssetId }));
  }

  public archiveFinancialAsset(financialAssetId: number): void {
    this.store.dispatch(ArchiveFinancialAsset({ financialAssetId }));
  }

  public updateFinancialAsset(
    financialAsset: FinancialAsset,
    refObjectId: number,
    financialAssetId: number,
  ): void {
    this.store.dispatch(UpdateFinancialAsset({ financialAsset, refObjectId, financialAssetId }));
  }
}
