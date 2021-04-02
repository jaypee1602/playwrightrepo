import { Injectable } from '@angular/core';
import jwt_decode from 'jwt-decode';
import { BehaviorSubject } from 'rxjs';
import { StoreService } from '@app/core/services/store.service';

@Injectable({
  providedIn: 'root',
})
export class TenantsService {
  tenantList$ = new BehaviorSubject([]);

  hasTenant$ = new BehaviorSubject(false);

  constructor(private storeService: StoreService) {}

  setTenantData(token): Promise<void> {
    if (!token) {
      return;
    }

    const decoded: any = jwt_decode(token);
    const { resource_access } = decoded; // eslint-disable-line
    const tenantList = Object.keys(resource_access)
      .filter((item) => item !== 'account')
      .sort();
    this.tenantList$.next(tenantList);

    console.log('tenantList', tenantList);

    // eslint-disable-next-line consistent-return
    return new Promise((resolveFn, rejectFn) => {
      if (tenantList && tenantList.length > 1) {
        console.log(1);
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
        console.log(2);
        const tenant = tenantList[0];
        this.setTenant(tenant, false);
        this.hasTenant$.next(true);
        resolveFn();
      } else {
        console.log(3);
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

  getTenant() {
    return this.storeService.getPersisted('tenant');
  }

  removeTenant() {
    this.storeService.removePersisted('tenant');
  }
}
