import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { canUpload, isMyUserAdmin, isMyUserRefObjectAdmin } from '@app/core/store/my-user';
import { routesList } from '@app/constants';
import { TenantsService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
})
export class NavigationComponent {
  routesList = routesList;

  canUpload$: Observable<boolean>;

  isUserAdmin$: Observable<boolean>;

  isUserRefObjectAdmin$: Observable<boolean>;

  selectedTenant: string;

  tenantList: string[] = [];

  constructor(
    private readonly store: Store<State>,
    private readonly userService: UserService,
    private readonly tenantsService: TenantsService,
  ) {
    this.canUpload$ = this.store.select(canUpload);
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    this.isUserRefObjectAdmin$ = this.store.select(isMyUserRefObjectAdmin);
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
    this.selectedTenant = tenantsService.getTenant();
  }

  onSelectTenant(tenant: string): void {
    this.tenantsService.setTenant(tenant);
  }

  closeTaskNotification(tasksNotificationsComponent: { isOpened: boolean }): void {
    if (tasksNotificationsComponent && tasksNotificationsComponent.isOpened) {
      // eslint-disable-next-line no-param-reassign
      tasksNotificationsComponent.isOpened = false;
    }
  }
}
