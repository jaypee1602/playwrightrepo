import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { TenantsService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';

@Injectable()
export class LocalTenantGuard implements CanActivate {
  constructor(
    private tenantsService: TenantsService,
    private router: Router,
  ) {}

  canActivate(): boolean {
    if (this.tenantsService.getTenant()) {
      this.router.navigate([routesList.dashboard]);
      return false;
    }
    return true;
  }
}
