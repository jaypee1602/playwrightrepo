import { Injectable, Injector, LOCALE_ID } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { select, Store } from '@ngrx/store';
import { State } from '@app/core/store/index';
import  * as  AuthSelectors from '@app/core/store/auth/auth.selectors';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Workspace } from '../models/workspace.model';
import { environment } from '../../../environments/environment';
import { RefObject } from '../models/refObject.model';
import { LOCALE_CATEGORIES, BASE_ASSET_URL } from '../../constants';
import { Category } from '../models/category.model';
import { InformationUnit } from '../models/informationUnit.model';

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
        { username, password },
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
        .set("minStatus", min.toString())
        .set("maxStatus", max.toString());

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
}

