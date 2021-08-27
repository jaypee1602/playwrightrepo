import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { UserService } from '@app/core/services/user.service';
import { canUpload, isMyUserAdmin, isMyUserRefObjectAdmin } from '@app/core/store/my-user';
import { logout } from '@app/core/store/auth/auth.actions';
import { routesList } from '@app/constants';
import { User } from '@app/core/models';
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

  user$: Observable<User>;

  canUpload$: Observable<boolean>;

  isUserAdmin$: Observable<boolean>;

  isUserRefObjectAdmin$: Observable<boolean>;

  selectedTenant: string;

  tenantList: string[] = [];

  isHandset$: Observable<boolean> = this.breakpointObserver
    .observe(Breakpoints.Handset)
    .pipe(map((result) => result.matches));

  constructor(
    private readonly store: Store<State>,
    private readonly breakpointObserver: BreakpointObserver,
    private readonly userService: UserService,
    private readonly tenantsService: TenantsService,
  ) {
    this.user$ = this.userService.myUser$;
    this.canUpload$ = this.store.select(canUpload);
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    this.isUserRefObjectAdmin$ = this.store.select(isMyUserRefObjectAdmin);
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
    this.selectedTenant = tenantsService.getTenant();
  }

  logout(): void {
    this.store.dispatch(logout());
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
