import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Category,
  InformationUnit,
  InformationUnitComment,
  InformationUnitsResponse,
  Paging,
} from '@app/shared/models';
import { map } from 'rxjs/operators';
import { STATUSES_LIST } from '@app/shared/constants';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class InformationUnitsApiService {
  statuses = STATUSES_LIST;

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/categories`)
      .pipe(map((data: { categories: Category[] }) => data.categories));
  }

  getInformationUnitsForStatusRange(
    isHiddenOnUpv: boolean,
    min?: string,
    max?: string,
    page?: string | number,
    size?: string | number,
    sort?: string,
    statusId?: string,
    category?: string,
    refObjectId?: string,
    userId?: string,
    partnerId?: string,
  ): Observable<InformationUnitsResponse> {
    let params = new HttpParams();
    if (isHiddenOnUpv) {
      params = params.set('isHiddenOnUpv', !isHiddenOnUpv);
    }
    if (min?.toString()) {
      params = params.set('minStatus', min.toString());
    }
    if (max) {
      params = params.set('maxStatus', max.toString());
    }
    if (page) {
      params = params.set('page', page.toString());
    }
    if (size) {
      params = params.set('size', size.toString());
    }
    if (sort) {
      params = params.set('sort', sort.toString());
    }
    if (statusId) {
      const pStatusString = [];
      const arrayStatus = statusId.split(',');
      arrayStatus.forEach((item) => {
        pStatusString.push(this.statuses.find((x) => x.id === item).params);
      });
      params = params.set('status', pStatusString.toString());
    }
    if (category) {
      params = params.set('category', category.toString());
    }
    if (refObjectId) {
      params = params.set('refObjectId', refObjectId.toString());
    }
    if (userId) {
      params = params.set('userId', userId.toString());
    }
    if (partnerId) {
      params = params.set('partnerId', partnerId.toString());
    }

    return this.http
      .get(environment.api().informationUnitsApi, { params })
      .pipe(map((data: { informationUnits: InformationUnit[]; pageable: Paging }) => data));
  }

  getInformationUnitById(id: string | number): Observable<InformationUnit> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/${id}`)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
  }

  deleteInfoUnit(infoUnitId: number): Observable<InformationUnit> {
    return this.http.delete(`${environment.api().informationUnitsApi}/${infoUnitId}`);
  }

  updateInfoUnit(infoUnit: Partial<InformationUnit>): Observable<InformationUnit> {
    const { id, ...fields } = infoUnit;

    return this.http
      .put(`${environment.api().informationUnitsApi}/${id}`, fields)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
  }

  commentInfoUnit(infoUnitId: number, comment: string): Observable<InformationUnitComment> {
    return this.http
      .post<{ comment: InformationUnitComment }>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments`,
        { comment },
      )
      .pipe(map((data: { comment: InformationUnitComment }) => data.comment));
  }

  deleteInfoUnitComment(infoUnitId: number, commentId: number): Observable<InformationUnitComment> {
    return this.http
      .delete<InformationUnitComment>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments/${commentId}`,
      )
      .pipe(map((data: InformationUnitComment) => data));
  }

  getInfoUnitComments(infoUnitId: number): Observable<InformationUnitComment[]> {
    return this.http
      .get<{ comments: InformationUnitComment[] }>(
        `${environment.api().informationUnitsApi}/${infoUnitId}/comments`,
      )
      .pipe(map((data: { comments: InformationUnitComment[] }) => data.comments));
  }

  getInfoUnitById(infoUnitId: number): Observable<InformationUnit> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/${infoUnitId}`)
      .pipe(map((data: { informationUnit: InformationUnit }) => data.informationUnit));
  }

  getPageByInfoUnitId(
    min?: string,
    max?: string,
    infoUnitId?: string | number,
    pageSize = 10,
  ): Observable<{ pageNumber?: number }> {
    let params = new HttpParams();
    params = params.set('size', pageSize);
    if (min?.toString()) {
      params = params.set('minStatus', min.toString());
    }
    if (max) {
      params = params.set('maxStatus', max.toString());
    }
    if (infoUnitId) {
      params = params.set('infoUnitId', infoUnitId.toString());
    }
    return this.http.get(`${environment.api().informationUnitsApi}/${infoUnitId}/page-number`, { params });
  }
}
