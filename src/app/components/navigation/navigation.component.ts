import { Component, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { canUpload, isMyUserAdmin } from '@app/core/store/my-user';
import { routesList } from '@app/constants';
import { RefObjectService, TenantsService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { filter, map, withLatestFrom } from 'rxjs/operators';
import { User } from '@app/core/models';
import { NavigationEnd, Router } from '@angular/router';
import { MatSidenav } from '@angular/material/sidenav';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { AuthFacadeService } from '@app/auth/services/auth-facade.service';
import { FormWizardService } from '../form-wizard/form-wizard.service';

@UntilDestroy()
@Component({
  selector: 'do-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
})
export class NavigationComponent implements OnInit {
  routesList = routesList;

  canUpload$: Observable<boolean>;

  user$: Observable<User>;

  isUserAdmin$: Observable<boolean>;

  selectedTenant: string;

  tenantList: string[] = [];

  isHandset$: Observable<boolean> = this.breakpointObserver
    .observe(Breakpoints.Handset)
    .pipe(map((result) => result.matches));

  @ViewChild('drawer') drawer: MatSidenav;

  private isMyUserAdmin = false;

  constructor(
    private readonly store: Store<State>,
    private readonly userService: UserService,
    private readonly tenantsService: TenantsService,
    private confirmDialogService: ConfirmDialogService,
    private readonly breakpointObserver: BreakpointObserver,
    private router: Router,
    private authFacadeService: AuthFacadeService,
    private formWizardService: FormWizardService,
    private refObjectService: RefObjectService,
  ) {
    this.canUpload$ = this.store.select(canUpload);
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
    this.user$ = this.userService.myUser$;
    this.selectedTenant = tenantsService.getTenant();
  }

  ngOnInit(): void {
    this.closeSidenavOnNavigation();

    this.isUserAdmin$.pipe(untilDestroyed(this)).subscribe((isUserAdmin) => {
      this.isMyUserAdmin = isUserAdmin;
    });

    if (
      this.formWizardService.getWizardFormOpenState() ||
      (this.isMyUserAdmin && !this.refObjectService.refObjects.length)
    ) {
      this.openWizardComponent();
    }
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

  closeSidenavOnNavigation(): void {
    this.router.events
      .pipe(
        untilDestroyed(this),
        withLatestFrom(this.isHandset$),
        filter(([a, b]) => b && a instanceof NavigationEnd),
      )
      .subscribe(() => this.drawer?.close());
  }

  onLogout(): void {
    this.confirmDialogService
      .open('views.dialogues.logOut', 'labels.logout', undefined, undefined, true, 'ghost')
      .pipe(untilDestroyed(this))
      .subscribe((confirm) => {
        if (confirm) {
          this.authFacadeService.logoutUser();
        }
      });
  }

  public openWizardComponent(): void {
    if (this.isMyUserAdmin) {
      this.formWizardService.openWizardComponent();
    }
  }
}
