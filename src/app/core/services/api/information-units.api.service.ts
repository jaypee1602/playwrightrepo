import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { StoreService } from '@app/core/services';
import { Observable } from 'rxjs';
import {
  Category,
  InformationUnit,
  InformationUnitComment,
  InformationUnitsResponse,
  Pageable,
} from '@app/core/models';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class InformationUnitsApiService {
  constructor(private http: HttpClient, private storeService: StoreService) {}

  getCategories(): Observable<Category[]> {
    return this.http
      .get(`${environment.api().informationUnitsApi}/categories`)
      .pipe(map((data: { categories: Category[] }) => data.categories));
  }

  getInformationUnitsForStatusRange(
    min?: string,
    max?: string,
    page?: string | number,
    size?: string | number,
    sortProperty?: string,
    sortDirection?: string,
  ): Observable<InformationUnitsResponse> {
    let params = new HttpParams();
    if (min && min.toString()) {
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
    if (sortProperty && sortDirection) {
      params = params.set('sort', sortProperty.toString() + ','+ sortDirection.toString());
    }

    return this.http
      .get(environment.api().informationUnitsApi, { params })
      .pipe(map((data: { informationUnits: InformationUnit[]; pageable: Pageable }) => data));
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
}
