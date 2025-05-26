import { Injectable } from "@angular/core";
import { Apollo } from "apollo-angular";
import { map, Observable, of, shareReplay } from "rxjs";
import { FinancialAssetCreateData, FinancialAssetsParams, FinancialAssetStatus, FinancialAssetUpdateData } from "./financial-assets.interface";
import { createFinancialAssetArtworkMutation, createFinancialAssetBankAccountMutation, createFinancialAssetJewelryMutation, createFinancialAssetLoanMutation, createFinancialAssetPreciousMetalMutation, createFinancialAssetRealEstateMutation, createFinancialAssetVehicleMutation, financialAssetDocumentsQuery, financialAssetNameCheckQuery, financialAssetQuery, financialAssetsQuery, updateFinancialAssetMutation } from "./financial-assets.queries";
import { FinancialAssetType } from "@app/shared/models";
import { HttpClient } from "@angular/common/http";
import { environment } from '../../../../environments/environment';

const CREATE_QUERY_MAP: Record<FinancialAssetType, [string, any]> = {
    'VEHICLE': ["createFinancialAssetVehicle", createFinancialAssetVehicleMutation],
    "YACHT": ["createFinancialAssetVehicle", createFinancialAssetVehicleMutation],
    "JEWELRY": ["createFinancialAssetJewelry", createFinancialAssetJewelryMutation],
    "PRECIOUS_METAL": ["createFinancialAssetPreciousMetal", createFinancialAssetPreciousMetalMutation],
    "ARTWORK": ["createFinancialAssetArtwork", createFinancialAssetArtworkMutation],
    "OTHER": ["createFinancialAssetArtwork", createFinancialAssetArtworkMutation],
    "REAL_ESTATE": ["createFinancialAssetRealEstate", createFinancialAssetRealEstateMutation],
    "LOAN": ["createFinancialAssetLoan", createFinancialAssetLoanMutation],
    "BANK_ACCOUNT": ["createFinancialAssetBankAccount", createFinancialAssetBankAccountMutation],
    "INVESTMENT_ACCOUNT": ["createFinancialAssetBankAccount", createFinancialAssetBankAccountMutation],
    "CRYPTO_CURRENCY": ["createFinancialAssetBankAccount", createFinancialAssetBankAccountMutation],
    "RETIREMENT_PROVISION": ["createFinancialAssetBankAccount", createFinancialAssetBankAccountMutation],
    "PRIVATE_EQUITY": ["createFinancialAssetBankAccount", createFinancialAssetBankAccountMutation],
};

@Injectable({
    providedIn: 'root',
})
export class FinancialAssetsService {

    constructor(
        private apollo: Apollo,
        private http: HttpClient,
    ) { }

    fetchOverview(params: FinancialAssetsParams) {
        return this.apollo
            .query({
                query: financialAssetsQuery,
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
                    }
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
                    id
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
                        data: data.financialAsset ?? null,
                    };
                }),
            );
    }

    fetchDocumentsById(id: number) {
        return this.apollo
            .query({
                query: financialAssetDocumentsQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    id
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
                        data: data.financialAssetDocuments ?? null,
                    };
                }),
            );
    }

    createItem(type: FinancialAssetType, data: FinancialAssetCreateData): Observable<number> {
        const [path, mutation] = CREATE_QUERY_MAP[type];
        return this.apollo
            .mutate({
                mutation,
                variables: {
                    input: {
                        ...data,
                    }
                }
            })
            .pipe(
                map(({ data, errors }) => {
                    const result = data[path];
                    return result?.id;
                }),
            );
    }

    updateItem(data: FinancialAssetUpdateData): Observable<any> {
        return this.apollo
            .mutate({
                mutation: updateFinancialAssetMutation,
                variables: {
                    input: {
                        ...data,
                    }
                }
            })
            .pipe(
                map(({ data, errors }) => {
                    return data.updateFinancialAsset ?? null;
                }),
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

}