import {Injectable} from '@angular/core';
import {CanActivate, Router} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {map, take} from 'rxjs/operators';
import * as fromAuth from '../store/auth';
import {routesList} from '@app/constants';

@Injectable()
export class LoggedInGuard implements CanActivate {

  constructor(
    private store: Store<fromAuth.AuthState>,
    private router: Router
  ) {
  }

  canActivate(): Observable<boolean> {
    return this.store.pipe(
      select(fromAuth.isLoggedIn),
      map(isLoggedIn => {
        if (isLoggedIn) {
          this.router.navigate([routesList.dashboard]);
          return false;
        }
        return true;
      }),
      take(1)
    );
  }
}
