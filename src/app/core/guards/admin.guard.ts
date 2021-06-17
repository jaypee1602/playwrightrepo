import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { filter, map, take } from 'rxjs/operators';
import { State } from '@app/core/store';
import { getMyUserRights } from '@app/core/store/my-user';
import { routesList } from '@app/constants';
import { UserRole } from '@app/core/models';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private store: Store<State>, private router: Router) {}

  canActivate(): Observable<boolean> {
    return this.store.pipe(
      select(getMyUserRights),
      filter((isRights) => !!isRights),
      take(1),
      map((rights) => {
        if (!rights.roles.includes(UserRole.USER_ADMIN)) {
          this.router.navigate([routesList.dashboard]);
          return false;
        }
        return true;
      }),
    );
  }
}
