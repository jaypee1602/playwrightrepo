import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { BehaviorSubject } from 'rxjs';
import { LocalStoreService } from '@app/shared/services/local/local-store.service';
import { TokenDecoded } from '@app/shared/models';
import { Router } from '@angular/router';
import { STORED_TENANT_KEY } from '@app/shared/constants/store.constants';
import { WorkspaceModel } from '@app/shared/models/workspace.model';
import { Apollo } from 'apollo-angular';
import { InMemoryCache } from '@apollo/client/core';
import { HttpLink } from 'apollo-angular/http';
import { environment } from '../../../../environments/environment';
import { routesList } from '@app/shared/constants';

@Injectable({
  providedIn: 'root',
})
export class TenantsService {
  tenantList$ = new BehaviorSubject([]);

  hasTenant$ = new BehaviorSubject(false);

  constructor(
    private storeService: LocalStoreService,
    private router: Router,
    private apollo: Apollo,
    private httpLink: HttpLink,
  ) {}

  setTenantData(token: string): Promise<void> {
    if (!token) {
      return;
    }

    const decoded: TokenDecoded = jwtDecode(token);

    const tenantList = (decoded.workspace_permissions.workspaces as unknown as WorkspaceModel[]) || [];
    this.tenantList$.next(tenantList);

    return new Promise((resolveFn, rejectFn) => {
      const tenantFromStore = this.storeService.getPersisted('tenant');
      if (tenantList?.length > 1) {
        if (tenantFromStore) {
          const isExist = tenantList.find((x) => x.dnsName === tenantFromStore);
          if (isExist) {
            this.hasTenant$.next(true);
            resolveFn();
          } else {
            this.removeTenant();
            this.hasTenant$.next(false);
            rejectFn();
          }
        } else {
          this.hasTenant$.next(false);
          rejectFn();
        }
      } else if (tenantList?.length === 1) {
        this.setTenant(tenantList[0], !tenantFromStore);
        this.apollo.removeClient();
        this.apollo.create({
          cache: new InMemoryCache(),
          link: this.httpLink.create({
            uri: environment.api().graphqlApi,
          }),
        });
        this.hasTenant$.next(true);
        resolveFn();
      } else {
        this.removeTenant();
        this.hasTenant$.next(false);
        rejectFn();
      }
    });
  }

  setTenant(tenant: WorkspaceModel, reload = true): void {
    this.storeService.persist(STORED_TENANT_KEY, tenant.dnsName);
    if (reload) this.navigateOrReload();
  }

  setTenantAndNavigate(tenant: string): void {
    this.storeService.persist(STORED_TENANT_KEY, tenant);
    this.navigateOrReload();
  }

  getTenant(): string {
    return this.storeService.getPersisted(STORED_TENANT_KEY);
  }

  removeTenant(): void {
    this.storeService.removePersisted(STORED_TENANT_KEY);
  }

  navigateOrReload() {
    setTimeout(() => {
      // if the current route is the dashboard reload the page
      if (
        this.router.url.startsWith(routesList.dashboard) ||
        this.router.url.startsWith(`/${routesList.dashboard}`)
      ) {
        window.location.reload();
      } else {
        window.location.href = window.location.origin + '/' + routesList.dashboard;
      }
    }, 100);
  }
}
