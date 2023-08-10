import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TenantsService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';
import { AuthFacadeService } from '@app/auth/services/auth-facade.service';

@UntilDestroy()
@Component({
  selector: 'do-tenants',
  templateUrl: './tenants.component.html',
  styleUrls: ['./tenants.component.scss'],
})
export class TenantsComponent {
  public tenantList: string[] = [];

  public selectedTenant: string;

  public routesList = routesList;

  constructor(private tenantsService: TenantsService, private authFacadeService: AuthFacadeService) {
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
    tenantsService.hasTenant$.pipe(untilDestroyed(this)).subscribe((hasTenant) => {
      this.selectedTenant = hasTenant && tenantsService.getTenant();
    });
  }

  public logout(): void {
    this.authFacadeService.logoutUser();
  }

  public onSelectTenant(tenant: string): void {
    this.selectedTenant = tenant;
  }

  public save(): void {
    this.tenantsService.setTenantAndNavigate(this.selectedTenant);
  }
}
