import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthService } from '@app/core/services/auth.service';
import * as fromAuth from '../store/auth';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private store: Store<fromAuth.AuthState>,
    private authService: AuthService,
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): boolean {
    const hasIdToken = this.authService.hasValidIdToken();
    const hasAccessToken = this.authService.hasValidAccessToken();

    if (hasIdToken && hasAccessToken) {
      return true;
    }

    this.store.dispatch(fromAuth.logout());
    return false;
  }
}
