import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TealUIModalOptions } from '@teal-ui';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetAddComponentResolver implements Resolve<TealUIModalOptions<void>> {
  constructor(private readonly translate: TranslateService) {}

  resolve() {
    return of({
      title: this.translate.instant('financialAssets.addAsset'),
      closeLabel: this.translate.instant('actions.close'),
      submitLabel: this.translate.instant('actions.save'),
      hideCloseButton: true,
    });
  }
}
