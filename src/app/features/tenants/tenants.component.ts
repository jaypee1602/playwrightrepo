import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TenantsService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';
import { AuthFacadeService } from '@app/auth/services/auth-facade.service';
import { WorkspaceModel } from '@app/shared/models/workspace.model';

@UntilDestroy()
@Component({
  selector: 'do-tenants',
  templateUrl: './tenants.component.html',
  styleUrls: ['./tenants.component.scss'],
})
export class TenantsComponent {
  public tenantList: WorkspaceModel[] = [];

  public selectedTenant: WorkspaceModel;

  public routesList = routesList;

  constructor(
    private tenantsService: TenantsService,
    private authFacadeService: AuthFacadeService,
  ) {
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
  }

  public logout(): void {
    this.authFacadeService.logoutUser();
  }

  public onSelectTenant(tenant: WorkspaceModel): void {
    this.selectedTenant = tenant;
  }

  public save(): void {
    this.tenantsService.setTenantAndNavigate(this.selectedTenant.dnsName);
  }
}
