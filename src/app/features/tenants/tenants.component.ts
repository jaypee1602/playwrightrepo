import {Component, OnInit} from '@angular/core';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {logout} from '@app/core/store/auth/auth.actions';
import {TenantsService} from '@app/core/services';
import {routesList} from '@app/constants';


@UntilDestroy()
@Component({
  selector: 'do-tenants',
  templateUrl: './tenants.component.html',
  styleUrls: ['./tenants.component.scss']
})
export class TenantsComponent implements OnInit {

  tenantList: string[] = [];
  selectedTenant: string;
  showNavigation = false;
  routesList = routesList;

  constructor(
    private tenantsService: TenantsService,
    private readonly store: Store<State>
  ) {
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe(tenantList => this.tenantList = tenantList);
    this.selectedTenant = tenantsService.getTenant();
    this.showNavigation = !!this.selectedTenant;
  }

  ngOnInit() {
  }

  onSelectTenant(tenant) {
    this.selectedTenant = tenant;
  }

  setTenant() {
    this.tenantsService.setTenant(this.selectedTenant);
  }

  logout() {
    this.store.dispatch(logout());
  }
}
