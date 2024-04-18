import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Store, select } from '@ngrx/store';
import { State } from '@app/shared/models';
import { isMyUserAdmin } from '@app/store/my-user';
import { routesList } from '@app/shared/constants';
import { LoaderService } from '../services/local';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private store: Store<State>,
    private router: Router,
    private loaderService: LoaderService,
  ) {}

  canActivate(): Promise<boolean> {
    this.loaderService.isLoading.next(true);
    return new Promise((resolve) => {
      const isAdminSubscription = this.store.pipe(select(isMyUserAdmin)).subscribe((isAdmin) => {
        if (typeof isAdmin === 'boolean') {
          this.loaderService.isLoading.next(false);
          if (isAdmin) {
            resolve(true);
          } else {
            this.router.navigate([routesList.dashboard]);
            resolve(false);
          }
        }
      });

      isAdminSubscription.add(() => {
        this.loaderService.isLoading.next(false);
        this.router.navigate([routesList.dashboard]);
        resolve(false);
      });
    });
  }
}
