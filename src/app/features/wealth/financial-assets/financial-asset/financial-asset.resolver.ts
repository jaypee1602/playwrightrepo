import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TealUIModalOptions } from '@teal-ui';
import { combineLatest, map, of } from 'rxjs';
import { FinancialAssetsService } from '../financial-assets.service';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';

@Injectable({
    providedIn: 'root'
})
export class FinancialAssetComponentResolver implements Resolve<TealUIModalOptions<{
    asset: FinancialAsset;
    error: Error | undefined;
}>> {
    constructor(
        private service: FinancialAssetsService,
        private translate: TranslateService,
    ) { }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const id = route.params['id'];

        return combineLatest([
            this.service.fetchItemById(Number(id)),
            of({ data: {}, errors: [] }) // TODO
            // this.service.fetchDocumentsById(Number(id)),
        ]).pipe(
            map(([
                { data: asset, errors },
                { data: documents, errors: docErrors }
            ]) => {
                const error = errors && errors.length > 0 ? errors[0] : undefined;
                return ({
                    title: this.translate.instant(`financialAssets.types.${asset.type}`),
                    closeLabel: this.translate.instant('actions.close'),
                    submitLabel: this.translate.instant('actions.save'),
                    editLabel: this.translate.instant('actions.edit'),
                    data: {
                        asset,
                        documents,
                        error
                    }
                });
            }),
        );


    }
}
