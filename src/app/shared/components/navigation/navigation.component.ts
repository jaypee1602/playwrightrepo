import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AuthFacadeService } from '@app/auth/services/auth-facade.service';
import { routesList } from '@app/shared/constants';
import {
  STORED_WIZARD_FAILED_BANK_IMPORT,
  STORED_WIZARD_SUCCESSFUL_BANK_IMPORT,
} from '@app/shared/constants/store.constants';
import { BankImport, State, User } from '@app/shared/models';
import { WorkspaceModel } from '@app/shared/models/workspace.model';
import {
  ConfirmDialogService,
  JournalEntryService,
  RefObjectService,
  TenantsService,
} from '@app/shared/services/local';
import { ActionItemsService } from '@app/shared/services/local/action-items.service';
import { UserService } from '@app/shared/services/local/user.service';
import { isMyUserAdmin } from '@app/store/my-user';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, map, withLatestFrom } from 'rxjs/operators';
import { FormWizardService } from '../form-wizard/form-wizard.service';

@UntilDestroy()
@Component({
  selector: 'do-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
})
export class NavigationComponent implements OnInit {
  routesList = routesList;

  user$: Observable<User>;

  isUserAdmin$: Observable<boolean>;

  selectedTenant: string;

  tenantList: WorkspaceModel[] = [];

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
    private journalEntryService: JournalEntryService,
    private activatedRoute: ActivatedRoute,
    private actionItemsService: ActionItemsService,
  ) {
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    tenantsService.tenantList$.pipe(untilDestroyed(this)).subscribe((tenantList) => {
      this.tenantList = tenantList;
    });
    this.user$ = this.userService.myUser$;
    this.selectedTenant = tenantsService.getTenant();
  }

  ngOnInit(): void {
    this.actionItemsService.loadAndSetActionItems();
    this.closeSidenavOnNavigation();

    this.isUserAdmin$.pipe(untilDestroyed(this)).subscribe((isUserAdmin) => {
      this.isMyUserAdmin = isUserAdmin;
      if (this.isMyUserAdmin) {
        this.setWizardOpenState();
        this.setWizardFailedBankImportState();
      }
    });
  }

  private setWizardOpenState(): void {
    if (
      this.formWizardService.getWizardFormOpenState() ||
      (this.isMyUserAdmin && !this.refObjectService.refObjects.length)
    ) {
      this.openWizardComponent();
    }
  }

  private setWizardFailedBankImportState(): void {
    if (this.isMyUserAdmin && this.formWizardService.isSavedWizardDataInStorage()) {
      if (this.activatedRoute.snapshot.queryParamMap.get('bankImport') === BankImport.fail) {
        this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_FAILED_BANK_IMPORT, true);
      } else if (this.activatedRoute.snapshot.queryParamMap.get('bankImport') === BankImport.success) {
        this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_SUCCESSFUL_BANK_IMPORT, true);
      }
    }
  }

  onSelectTenant(tenant: WorkspaceModel): void {
    this.tenantsService.setTenant(tenant);
  }

  closeTaskNotification(tasksNotificationsComponent: { isOpened: boolean }): void {
    if (tasksNotificationsComponent?.isOpened) {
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
      .subscribe(() => {
        (async () => {
          await this.drawer?.close();
        })();
      });
  }

  onLogout(): void {
    this.confirmDialogService
      .open('views.dialogues.logOut', 'labels.logout', undefined, undefined, undefined, true, 'ghost')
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

  loadLazy() {
    if (this.routesList.bookingsReview === this.router.url.split('/')?.[2]) {
      this.journalEntryService.eventScroll.next(true);
    }
  }
}
