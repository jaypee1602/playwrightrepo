import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';
import { AuthService } from '@app/auth/services/auth.service';
import { AuthFacadeService } from '@app/auth/services/auth-facade.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private authFacadeService: AuthFacadeService,
    private authService: AuthService,
  ) {}

  public canActivate(): boolean {
    const hasIdToken = this.authService.hasValidIdToken();
    const hasAccessToken = this.authService.hasValidAccessToken();
    if (hasIdToken && hasAccessToken) {
      return true;
    }

    this.authFacadeService.logoutUser();
    return false;
  }
}
