import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { combineLatest, Observable } from 'rxjs';
import { User, UserCreate, UserRights, UserSettings } from '@app/shared/models';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersApiService {
  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
  ) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get(environment.api().usersApi).pipe(map((data: { users: User[] }) => data.users));
  }

  getBatchUsersRights(): Observable<UserRights[]> {
    return this.http
      .get(`${environment.api().userRightsApi}`)
      .pipe(map((data: { usersRights: UserRights[] }) => data.usersRights));
  }

  getUsersRightsWithIds(userIds: number[]): Observable<UserRights[]> {
    const requests = [];

    userIds.forEach((userId) => {
      requests.push(this.http.get<UserRights>(`${environment.api().userRightsApi}/${userId}`));
    });

    return combineLatest<UserRights[]>(requests);
  }

  getUsersRightsWithIds(userIds: number[]): Observable<UserRights[]> {
    const requests = [];

    userIds.forEach((userId) => {
      requests.push(this.http.get<UserRights>(`${environment.api().userRightsApi}/${userId}`));
    });

    return combineLatest<UserRights[]>(requests);
  }

  updateBatchUsersRights(usersRights: UserRights[]): Observable<UserRights[]> {
    return this.http
      .put<{ usersRights: UserRights[] }>(environment.api().userRightsApi, usersRights)
      .pipe(map((response: { usersRights: UserRights[] }) => response.usersRights));
  }

  getUserRights(userId: number): Observable<Partial<UserRights>> {
    return this.http.get(`${environment.api().userRightsApi}/${userId}`);
  }

  updateUserRights(userRights: UserRights): Observable<Partial<UserRights>> {
    return this.http.put(`${environment.api().userRightsApi}/${userRights.userId}`, userRights);
  }

  upsertUser(user: Partial<UserCreate>): Observable<User> {
    return user.id ? this.updateUser(user) : this.createUser(user);
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.http.post(environment.api().usersApi, user).pipe(map((data: { user: User }) => data.user));
  }

  updateUser(user: Partial<User>): Observable<User> {
    return this.http
      .put(`${environment.api().usersApi}/${user.id}`, user)
      .pipe(map((data: { user: User }) => data.user));
  }

  deleteUser(userId: number): Observable<Partial<User>> {
    return this.http.delete(`${environment.api().usersApi}/${userId}`);
  }

  getMyUser(): Observable<User> {
    return this.http.get(`${environment.api().usersApi}/me`).pipe(map((data: { user: User }) => data.user));
  }

  getAllUserSettings(): Observable<UserSettings> {
    return this.http
      .get<{ userSettings: UserSettings }>(environment.api().widgetsApi)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }

  setAllUserSettings(userSettings: UserSettings): Observable<UserSettings> {
    return this.http
      .post<{ userSettings: UserSettings }>(environment.api().widgetsApi, userSettings)
      .pipe(map((data: { userSettings: UserSettings }) => data.userSettings));
  }
}
