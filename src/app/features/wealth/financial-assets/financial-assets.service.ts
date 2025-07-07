import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentCategory, PageType } from '@app/shared/grapql/graphql-types';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { FinancialAssetType } from '@app/shared/models';
import { Apollo, TypedDocumentNode } from 'apollo-angular';
import { formatISO, parseISO } from 'date-fns';
import { catchError, map, Observable, of, shareReplay } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  FinancialAssetCreateData,
  FinancialAssetsParams,
  FinancialAssetStatus,
  FinancialAssetUpdateData,
} from './financial-assets.interface';
import {
  archiveFinancialAssetMutation,
  createFinancialAssetArtworkMutation,
  createFinancialAssetBankAccountMutation,
  createFinancialAssetCryptoCurrencyMutation,
  createFinancialAssetInvestmentAccountMutation,
  createFinancialAssetJewelryMutation,
  createFinancialAssetLoanMutation,
  createFinancialAssetOtherMutation,
  createFinancialAssetPreciousMetalMutation,
  createFinancialAssetPrivateEquityMutation,
  createFinancialAssetRealEstateMutation,
  createFinancialAssetRetirementProvisionMutation,
  createFinancialAssetVehicleMutation,
  createFinancialAssetYachtMutation,
  financialAssetNameCheckQuery,
  financialAssetQuery,
  financialAssetsQuery,
  updateFinancialAssetMutation,
} from './financial-assets.queries';

// This is required until graphql will provide a unified way to create financial assets
const CREATE_QUERY_MAP: Record<FinancialAssetType, [string, TypedDocumentNode]> = {
  VEHICLE: ['createFinancialAssetVehicle', createFinancialAssetVehicleMutation],
  YACHT: ['createFinancialAssetYacht', createFinancialAssetYachtMutation],
  JEWELRY: ['createFinancialAssetJewelry', createFinancialAssetJewelryMutation],
  PRECIOUS_METAL: ['createFinancialAssetPreciousMetal', createFinancialAssetPreciousMetalMutation],
  ARTWORK: ['createFinancialAssetArtwork', createFinancialAssetArtworkMutation],
  OTHER: ['createFinancialAssetOther', createFinancialAssetOtherMutation],
  REAL_ESTATE: ['createFinancialAssetRealEstate', createFinancialAssetRealEstateMutation],
  LOAN: ['createFinancialAssetLoan', createFinancialAssetLoanMutation],
  BANK_ACCOUNT: ['createFinancialAssetBankAccount', createFinancialAssetBankAccountMutation],
  INVESTMENT_ACCOUNT: [
    'createFinancialAssetInvestmentAccount',
    createFinancialAssetInvestmentAccountMutation,
  ],
  CRYPTO_CURRENCY: ['createFinancialAssetCryptoCurrency', createFinancialAssetCryptoCurrencyMutation],
  RETIREMENT_PROVISION: [
    'createFinancialAssetRetirementProvision',
    createFinancialAssetRetirementProvisionMutation,
  ],
  PRIVATE_EQUITY: ['createFinancialAssetPrivateEquity', createFinancialAssetPrivateEquityMutation],
};

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsService {
  constructor(
    private readonly apollo: Apollo,
    private readonly http: HttpClient,
  ) {}

  fetchOverview(params: FinancialAssetsParams) {
    return this.apollo
      .query({
        query: financialAssetsQuery,
        context: {
          hideErrorToast: true,
        },
        fetchPolicy: 'no-cache',
        variables: {
          searchInput: {
            unitId: params.unitId ? params.unitId : undefined,
            archived: params.status === FinancialAssetStatus.ARCHIVED,
            orderBy: params.sortBy ? params.sortBy : undefined,
            pageContext: {
              cursor: params.cursor ? params.cursor : undefined,
              pageType: params.pageType ? params.pageType : undefined,
              pageSize: params.limit,
              pageOrder: params.sortDirection ? params.sortDirection : undefined,
            },
          },
        },
      })
      .pipe(
        map(({ data, errors }) => {
          // handle errors and return no data
          if (errors !== undefined) {
            return {
              hasError: true,
              errors,
              data: null,
            };
          }

          // return data
          return {
            hasError: false,
            errors: undefined,
            data: data.financialAssets ?? [],
          };
        }),
      );
  }

  fetchItemById(id: number) {
    return this.apollo
      .query({
        query: financialAssetQuery,
        fetchPolicy: 'no-cache',
        variables: {
          id,
          documentsInput: {
            category: DocumentCategory.IMPORTANT_DOCUMENT,
            pageContext: {
              cursor: undefined,
              pageType: PageType.Next,
              pageSize: 10000,
              pageOrder: PageOrder.Ascending,
            },
          },
        },
      })
      .pipe(
        map(({ data, errors }) => {
          // handle errors and return no data
          if (errors !== undefined) {
            return {
              hasError: true,
              errors,
              data: null,
            };
          }

          // return data
          return {
            hasError: false,
            errors: undefined,
            data: data.financialAsset
              ? {
                  ...data.financialAsset,
                  acquisitionDate: data.financialAsset.acquisitionDate
                    ? parseISO(data.financialAsset.acquisitionDate)
                    : null,
                }
              : null,
          };
        }),
      );
  }

  private prepareAcquisitionDate(acquisitionDate: Date | string | undefined): string | undefined {
    if (!acquisitionDate) return undefined;
    return formatISO(new Date(acquisitionDate), { representation: 'date' });
  }

  createItem(type: FinancialAssetType, data: FinancialAssetCreateData): Observable<number> {
    const [path, mutation] = CREATE_QUERY_MAP[type];
    return this.apollo
      .mutate({
        mutation,
        variables: {
          input: {
            ...data,
            acquisitionDate: this.prepareAcquisitionDate(data.acquisitionDate),
          },
        },
      })
      .pipe(
        map(({ data, errors }) => {
          if ((errors?.length ?? 0) !== 0) return null;
          const result = data[path];
          return result?.id;
        }),
      );
  }

  updateItem(data: FinancialAssetUpdateData): Observable<boolean> {
    return this.apollo
      .mutate({
        mutation: updateFinancialAssetMutation,
        variables: {
          input: {
            ...data,
            acquisitionDate: this.prepareAcquisitionDate(data.acquisitionDate),
          },
        },
      })
      .pipe(
        map(({ errors }) => {
          if (errors === undefined) return true;
          return (errors?.length ?? 0) === 0;
        }),
        catchError(() => of(false)),
      );
  }

  uploadProfilePicture(id: number, file: File) {
    const fd = new FormData();

    fd.append('source', 'WEB_UPLOAD');
    fd.append('image', file, file.name);

    return this.http
      .put(`${environment.api().financialAssetsApi}/${id}/upload-image`, fd)
      .pipe(shareReplay(1));
  }

  deleteProfilePicture(id: number) {
    return this.http
      .delete(`${environment.api().financialAssetsApi}/${id}/delete-image`)
      .pipe(shareReplay(1));
  }

  checkAssetName(name: string): Observable<boolean> {
    return this.apollo
      .query<{
        financialAssetNameUnique: boolean;
      }>({
        query: financialAssetNameCheckQuery,
        fetchPolicy: 'no-cache',
        variables: { name },
      })
      .pipe(map((result) => result.data.financialAssetNameUnique));
  }

  archiveItem(id: number): Observable<boolean> {
    return this.apollo
      .mutate({
        mutation: archiveFinancialAssetMutation,
        variables: {
          input: {
            id,
          },
        },
      })
      .pipe(
        map(({ errors }) => {
          if (errors === undefined) return true;
          return (errors?.length ?? 0) === 0;
        }),
        catchError(() => of(false)),
      );
  }
}
