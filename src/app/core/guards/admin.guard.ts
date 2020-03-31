import {Injectable} from '@angular/core';
import {CanActivate, Router} from '@angular/router';
import {Observable} from 'rxjs';
import {Store, select} from '@ngrx/store';
import {filter, map, take} from 'rxjs/operators';
import {State} from '@app/core/store';
import {getUserRights} from '@app/core/store/user';
import {routesList, USER_ADMIN} from '@app/constants';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private store: Store<State>,
    private router: Router
  ) {
  }

  canActivate(): Observable<boolean> {
    return this.store.pipe(
      select(getUserRights),
      filter(isRights => !!isRights),
      take(1),
      map(rights => {
        if (!rights.roles.includes(USER_ADMIN)) {
          this.router.navigate([routesList.dashboard]);
          return false;
        } else {
          return true;
        }
      }),
    );
  }
}
