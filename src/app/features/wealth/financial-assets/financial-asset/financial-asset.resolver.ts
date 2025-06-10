import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { TranslateService } from '@ngx-translate/core';
import { TealUIModalOptions } from '@teal-ui';
import { map } from 'rxjs';
import { FinancialAssetsService } from '../financial-assets.service';
import { IconMap } from '../icon-map';

interface Data {
  asset: FinancialAsset;
  error: Error | undefined;
}

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetComponentResolver implements Resolve<TealUIModalOptions<Data>> {
  constructor(
    private readonly service: FinancialAssetsService,
    private readonly translate: TranslateService,
  ) {}

  resolve(route: ActivatedRouteSnapshot) {
    const id = route.params['id'];

    const edit = route.queryParams['edit'] === 'true';

    return this.service.fetchItemById(Number(id)).pipe(
      map(({ data: asset, errors }) => {
        const error = errors && errors.length > 0 ? errors[0] : undefined;

        const options: TealUIModalOptions<Data> = {
          title: this.translate.instant(`financialAssets.types.${asset.type}`),
          closeLabel: this.translate.instant('actions.close'),
          submitLabel: this.translate.instant('actions.save'),
          editLabel: this.translate.instant('actions.edit'),
          cancelLabel: this.translate.instant('actions.cancel'),
          icon: IconMap[asset.type as keyof typeof IconMap],
          edit,
          data: {
            asset,
            error,
          },
        };

        return options;
      }),
    );
  }
}
