import { Injectable } from '@angular/core';
import jwt_decode from 'jwt-decode';
import { BehaviorSubject } from 'rxjs';
import { LocalStoreService } from '@app/shared/services/local/local-store.service';
import { TokenDecoded } from '@app/shared/models';
import { Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { STORED_TENANT_KEY } from '@app/shared/constants/store.constants';
import { WorkspaceModel } from '@app/shared/models/workspace.model';

@Injectable({
  providedIn: 'root',
})
export class TenantsService {
  tenantList$ = new BehaviorSubject([]);

  hasTenant$ = new BehaviorSubject(false);

  constructor(private storeService: LocalStoreService, private router: Router) {}

  setTenantData(token: string): Promise<void> {
    if (!token) {
      return;
    }

    const decoded: TokenDecoded = jwt_decode(token);

    const tenantList = (decoded.workspace_permissions.workspaces as unknown as WorkspaceModel[]) || [];
    this.tenantList$.next(tenantList.map((x) => x.dnsName));

    // eslint-disable-next-line consistent-return
    return new Promise((resolveFn, rejectFn) => {
      if (tenantList?.length > 1) {
        const tenantFromStore = this.storeService.getPersisted('tenant');
        if (tenantFromStore) {
          const isExist = tenantList.find((x) => x.dnsName === tenantFromStore);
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
      } else if (tenantList?.length === 1) {
        const tenant = tenantList[0];
        this.setTenant(tenant.dnsName, false);
        this.hasTenant$.next(true);
        resolveFn();
      } else {
        this.removeTenant();
        this.hasTenant$.next(false);
        rejectFn();
      }
    });
  }

  setTenant(tenant: string, reload = true): void {
    this.storeService.persist(STORED_TENANT_KEY, tenant);
    if (reload) {
      location.reload();
    }
  }

  setTenantAndNavigate(tenant: string): void {
    this.storeService.persist(STORED_TENANT_KEY, tenant);
    this.router.navigate([routesList.dashboard]).then(() => {
      location.reload();
    });
  }

  getTenant(): string {
    return this.storeService.getPersisted(STORED_TENANT_KEY);
  }

  removeTenant(): void {
    this.storeService.removePersisted(STORED_TENANT_KEY);
  }
}
