import { Injectable, Injector, LOCALE_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Workspace } from '../models/workspace.model';
import { environment } from '../../../environments/environment';
import { RefObject } from '../models/refObject.model';
import { LOCALE_CATEGORIES, BASE_ASSET_URL } from '../../constants';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(
    private http: HttpClient,
    private injector: Injector
  ) { }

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
    const locale = this.injector.get(LOCALE_ID);
    const filename: string = LOCALE_CATEGORIES + '_' + locale + '.json';

    return this.http
      .get<Category[]>(
        `${BASE_ASSET_URL}${locale}/${filename}`
      );
  }
}

