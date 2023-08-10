import { Pipe, PipeTransform } from '@angular/core';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Pipe({
  name: 'financialAssetName',
})
export class FinancialAssetNamePipe implements PipeTransform {
  constructor(private financialAssetsApiService: FinancialAssetsApiService) {}

  transform(refObjectId: number, financialAssetId: number): Observable<string> {
    if (!refObjectId || !financialAssetId) {
      return null;
    }
    return this.financialAssetsApiService
      .fetchSingleFinancialAsset(refObjectId, financialAssetId)
      .pipe(map((financialAsset) => financialAsset.name));
  }
}
