import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Matching } from '@app/shared/models';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MatchingApiService {
  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
  ) {}

  createMatching(matchObj: Matching): Observable<Matching> {
    return this.http
      .post(environment.api().matchingApi, matchObj)
      .pipe(map((data: { matching: Matching }) => data.matching));
  }

  updateMatching(matchingId: number, matchObj: Matching): Observable<Matching> {
    return this.http
      .put(`${environment.api().matchingApi}/${matchingId}`, matchObj)
      .pipe(map((data: { matching: Matching }) => data.matching));
  }

  getMatching(): Observable<Matching[]> {
    return this.http
      .get(environment.api().matchingApi)
      .pipe(map((data: { matchings: Matching[] }) => data.matchings));
  }

  deleteMatching(id: number): Observable<Matching> {
    return this.http.delete(`${environment.api().matchingApi}/${id}`);
  }
}
