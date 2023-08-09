import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FinancialAsset } from '@app/shared/models';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsApiService {
  constructor(private http: HttpClient) {}

  getFinancialAssetsByRefObject(refObjectId: number): Observable<FinancialAsset[]> {
    return this.http
      .get(`${environment.api().financialAssets}`, { params: { refObjectId } })
      .pipe(map((data: { financialAssets: FinancialAsset[] }) => data.financialAssets));
    // const httpParams = new HttpParams().set('refObjectId', refObjectId);
    // const httpOptions = { params: httpParams };
    // return this.http
    //   .post<{ comment: InformationUnitComment }>(
    //     `${environment.api().financialAssets}`,
    //     {
    //       name: 'test',
    //       type: 'VEHICLE',
    //       marketValue: 100,
    //       acquisitionValue: 100,
    //     },
    //     httpOptions
    //   );
  }
}
