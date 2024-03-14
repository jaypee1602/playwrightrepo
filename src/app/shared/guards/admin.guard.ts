import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { State } from '@app/shared/models';
import { isMyUserAdmin } from '@app/store/my-user';
import { routesList } from '@app/shared/constants';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private store: Store<State>,
    private router: Router,
  ) {}

  canActivate(): Observable<boolean> {
    return this.store.pipe(
      select(isMyUserAdmin),
      take(1),
      map((isAdmin: boolean) => {
        if (!isAdmin) {
          this.router.navigate([routesList.dashboard]);
          return false;
        }
        return true;
      }),
    );
  }
}
