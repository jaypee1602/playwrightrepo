import {Injectable, Injector, LOCALE_ID} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as AuthSelectors from '@app/core/store/auth/auth.selectors';
import {environment} from '../../../environments/environment';
import {RefObject, Category, InformationUnit, Partner, Workspace, User} from '@app/core/models';
import {LOCALE_CATEGORIES, BASE_ASSET_URL} from '../../constants';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  token: string;

  constructor(
    private http: HttpClient,
    private injector: Injector,
    private store: Store<State>
  ) {
    this.store.select(AuthSelectors.selectToken).subscribe(token => this.token = token);
  }

  login(username: string, password: string) {
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + btoa('do24:do24eingang')
      })
    };

    return this.http
      .post<any>(
        environment.api.tokensApi,
        {username, password},
        httpOptions
      );
  }

  getWorkspace(): Observable<Workspace> {
    return this.http.get<Workspace>(environment.api.workspaceApi).pipe(
      map((data: any) => data.mandator)
    );
  }

  getRefObject(refRootId): Observable<RefObject> {
    return this.http.get<RefObject>(environment.api.refTreeApi + '/' + refRootId);
  }

  getCategories() {
    console.log('----get cat');
    const locale = this.injector.get(LOCALE_ID);
    const filename: string = LOCALE_CATEGORIES + '_' + locale + '.json';

    return this.http
      .get<Category[]>(
        `${BASE_ASSET_URL}${locale}/${filename}`
      );
  }

  getInformationUnitsForStatusRange(min: number, max: number): Observable<InformationUnit[]> {
    const httpParams = new HttpParams()
      .set('minStatus', min.toString())
      .set('maxStatus', max.toString());

    const httpOptions = {
      params: httpParams
    };
    return this.http.get<InformationUnit>(environment.api.informationUnitsApi, httpOptions).pipe(
      map((data: any) => data.informationUnits)
    );
  }

  getFileDataStreamUrl(id: string | number) {
    return `${environment.api.filesApi}/${id}/download?auth_token=${this.token}`;
  }

  getPartners(): Observable<Partner[]> {
    return this.http.get<Partner[]>(environment.api.partyApi)
      .pipe(map((data: any) => data.partners));
  }

  deleteInfoUnit(infoUnitId: number) {
    return this.http.delete(environment.api.informationUnitsApi + '/' + infoUnitId);
  }

  updateInfoUnit(infoUnit: Partial<InformationUnit>): Observable<InformationUnit> {
    const { id, ...fields } = infoUnit;
    return this.http.put<InformationUnit>(environment.api.informationUnitsApi + '/' + id, fields)
      .pipe(map((data: any) => data.informationUnit));
  }

  uploadFiles(data: any) {
    const { file, categoryId, refObjectId } = data;
    const fd = new FormData();

    fd.append('file', file[0], file[0].name);
    fd.append('source', 'Upload');
    if (categoryId) {
      fd.append('category', categoryId);
    }
    if (refObjectId) {
      fd.append('refObjectId', refObjectId.toString());
    }

    return this.http.post(environment.api.filesApi, fd);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(environment.api.usersApi).pipe(
      map((data: any) => data.users)
    );
  }
}

