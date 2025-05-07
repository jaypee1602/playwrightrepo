import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { TenantsService } from '@app/shared/services/local';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    private tenantsService: TenantsService,
    private router: Router,
  ) {}

  canActivate(): Observable<boolean> {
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
