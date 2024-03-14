import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { TenantsService } from '@app/shared/services/local';
import { Observable } from 'rxjs';
import { routesList } from '@app/shared/constants';
import { map, take } from 'rxjs/operators';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    private tenantsService: TenantsService,
    private router: Router,
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.tenantsService.hasTenant$.pipe(
      take(1),
      map((hasTenant) => {
        if (!hasTenant) {
          this.router.navigate([routesList.tenants]);
          return false;
        }
        return true;
      }),
    );
  }
}
