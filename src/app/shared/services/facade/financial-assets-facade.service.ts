import { Injectable } from '@angular/core';
import {
  FinancialAsset,
  FinancialAssetLanguageEnum,
  FinancialAssetTypeEnum,
  FinancialAssetTypeObject,
  FinancialAssetsBatchIds,
  State,
} from '@app/shared/models';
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
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsFacadeService {
  private readonly financialAssetTypes: FinancialAssetTypeObject[] = [
    {
      type: FinancialAssetTypeEnum.VEHICLE,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.VEHICLE}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.VEHICLE),
    },
    {
      type: FinancialAssetTypeEnum.YACHT,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.YACHT}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.YACHT),
    },
    {
      type: FinancialAssetTypeEnum.JEWELRY,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.JEWELRY}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.JEWELRY),
    },
    {
      type: FinancialAssetTypeEnum.ARTWORK,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.ARTWORK}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.ARTWORK),
    },
    {
      type: FinancialAssetTypeEnum.PRECIOUS_METAL,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.PRECIOUS_METAL}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.PRECIOUS_METAL),
    },
    {
      type: FinancialAssetTypeEnum.REAL_ESTATE,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.REAL_ESTATE}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.REAL_ESTATE),
    },
    {
      type: FinancialAssetTypeEnum.LOAN,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.LOAN}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.LOAN),
    },
    {
      type: FinancialAssetTypeEnum.BANK_ACCOUNT,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.BANK_ACCOUNT}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.BANK_ACCOUNT),
    },
    {
      type: FinancialAssetTypeEnum.INVESTMENT_ACCOUNT,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.INVESTMENT_ACCOUNT}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.INVESTMENT_ACCOUNT),
    },
    {
      type: FinancialAssetTypeEnum.CRYPTO_CURRENCY,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.CRYPTO_CURRENCY}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.CRYPTO_CURRENCY),
    },
    {
      type: FinancialAssetTypeEnum.RETIREMENT_PROVISION,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.RETIREMENT_PROVISION}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.RETIREMENT_PROVISION),
    },
    {
      type: FinancialAssetTypeEnum.PRIVATE_EQUITY,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.PRIVATE_EQUITY}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.PRIVATE_EQUITY),
    },
    {
      type: FinancialAssetTypeEnum.OTHER,
      image: `assets/images/financial-assets/${FinancialAssetTypeEnum.OTHER}.svg`,
      label: this.translateService.instant(FinancialAssetLanguageEnum.OTHER),
    },
  ];

  constructor(
    private store: Store<State>,
    private translateService: TranslateService,
  ) {}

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

  public getFinancialAssetTypes(): FinancialAssetTypeObject[] {
    return this.financialAssetTypes;
  }
}
