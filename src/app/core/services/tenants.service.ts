import { Injectable } from '@angular/core';
import jwt_decode from 'jwt-decode';
import { BehaviorSubject } from 'rxjs';
import { StoreService } from '@app/core/services/store.service';
import { TokenDecoded } from '@app/core/models';
import { Router } from '@angular/router';
import { routesList } from '@app/constants';

@Injectable({
  providedIn: 'root',
})
export class TenantsService {
  tenantList$ = new BehaviorSubject([]);

  hasTenant$ = new BehaviorSubject(false);

  constructor(private storeService: StoreService, private router: Router) {}

  setTenantData(token): Promise<void> {
    if (!token) {
      return;
    }

    const decoded: TokenDecoded = jwt_decode(token);
    const { workspace_permissions = [] } = decoded; // eslint-disable-line
    console.log('decoded', decoded);
    workspace_permissions.some = ['READ', 'REFOBJECT_ADMIN', 'USER_ADMIN', 'WORKSPACE_ADMIN'];
    const tenantList = Object.keys(workspace_permissions);
    this.tenantList$.next(tenantList);

    // eslint-disable-next-line consistent-return
    return new Promise((resolveFn, rejectFn) => {
      if (tenantList && tenantList.length > 1) {
        const tenantFromStore = this.storeService.getPersisted('tenant');
        if (tenantFromStore) {
          const isExist = tenantList.includes(tenantFromStore);
          if (isExist) {
            this.hasTenant$.next(true);
            resolveFn();
          } else {
            this.hasTenant$.next(false);
            rejectFn();
          }
        } else {
          this.hasTenant$.next(false);
          rejectFn();
        }
      } else if (tenantList && tenantList.length === 1) {
        const tenant = tenantList[0];
        this.setTenant(tenant, false);
        this.hasTenant$.next(true);
        resolveFn();
      } else {
        this.removeTenant();
        this.hasTenant$.next(false);
        rejectFn();
      }
    });
  }

  setTenant(tenant: string, reload = true) {
    this.storeService.persist('tenant', tenant);
    if (reload) {
      location.reload();
    }
  }

  setTenantAndNavigate(tenant: string) {
    this.storeService.persist('tenant', tenant);
    this.router.navigate([routesList.dashboard]).then(() => {
      location.reload();
    });
  }

  getTenant() {
    return this.storeService.getPersisted('tenant');
  }

  removeTenant() {
    this.storeService.removePersisted('tenant');
  }
}
