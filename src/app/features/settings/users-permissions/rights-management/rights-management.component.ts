import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { routesList } from '@app/shared/constants';
import {
  PaymentAccountObjKeys,
  PaymentAccountType,
  RefObject,
  User,
  UserPermissionsEnum,
  UserRefObjPermissionsEnum,
  UserRights,
  UserRole,
} from '@app/shared/models';
import { ConfirmDialogService, UserService } from '@app/shared/services/local';
import { getPaymentsAll } from '@app/store/entities/payments';
import {
  UsersActions,
  UsersState,
  getRightsIsLoading,
  getUsersAll,
  getUsersRights,
} from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { Observable, Subject, filter, map, take, takeUntil } from 'rxjs';
import { GrantUserAccessComponent } from './grant-user-access/grant-user-access.component';

@UntilDestroy()
@Component({
  selector: 'do-rights-management',
  templateUrl: './rights-management.component.html',
  styleUrls: ['./rights-management.component.scss'],
})
export class RightsManagementComponent implements OnInit {
  public dialogRef: MatDialogRef<GrantUserAccessComponent>;

  public users: User[] = [];

  public originalUsersRightsInitial: UserRights[] = [];

  public originalUsersRights: UserRights[] = [];

  public changedPermissionsUserIds: number[] = [];

  public selectedUserId: number = null;

  public selectedRefObjectId: number = null;

  public userPermissions = UserPermissionsEnum;

  private paymentAccounts$ = this.store.select(getPaymentsAll);

  public paymentAccounts = [];

  public routesList = routesList;

  public getRightsIsLoading$: Observable<boolean> = this.store.select(getRightsIsLoading);

  private usersSubscription$ = new Subject<boolean>();

  public refObjectPermissionsList = [
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
      title: this.translateService.instant('userRights.preRecording'),
      description: this.translateService.instant('userRights.preRecordingDescription'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
      title: this.translateService.instant('userRights.detailCapture'),
      description: this.translateService.instant('userRights.detailCaptureDescription'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
      title: this.translateService.instant('userRights.performanceTesting'),
      description: this.translateService.instant('userRights.performanceTestingDescription'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
      title: this.translateService.instant('userRights.release'),
      description: this.translateService.instant('userRights.releaseDescription'),
    },
  ];

  get filterPaymentAccounts() {
    return this.paymentAccounts?.filter((account) => account?.refObjectId === this.selectedRefObjectId);
  }

  get refObjectPermissionsAreEmpty(): boolean {
    return !this.getCurrentRefObjectPermissions()?.length;
  }

  get isSelectedUserAdmin(): boolean {
    return this.originalUsersRights
      .find((right) => right.userId === this.selectedUserId)
      ?.roles?.includes(UserRole.ADMIN);
  }

  constructor(
    private store: Store<UsersState>,
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.store
      .select(getUsersAll)
      .pipe(untilDestroyed(this), takeUntil(this.usersSubscription$))
      .subscribe((users) => {
        this.users = users;
        this.selectedUserId = this.users?.[0]?.id;
        if (users?.length) {
          this.userService.fetchSingleUserRightsWithId(this.selectedUserId);
          this.usersSubscription$.next(true);
          this.usersSubscription$.unsubscribe();
        }
      });

    this.store
      .select(getUsersRights)
      .pipe(untilDestroyed(this))
      .subscribe((usersRights: UserRights[]) => {
        if (usersRights?.length) {
          this.originalUsersRightsInitial = JSON.parse(JSON.stringify(usersRights));
          this.originalUsersRights = JSON.parse(JSON.stringify(this.originalUsersRightsInitial));
          this.changedPermissionsUserIds = [];
        }
      });

    this.paymentAccounts$.pipe(untilDestroyed(this)).subscribe((paymentAccounts) => {
      this.paymentAccounts = paymentAccounts;
    });
  }

  public removePermissionsForUser(): void {
    this.confirmDialogService
      .open(
        this.translateService.instant('userRights.resetPermissionsText'),
        this.translateService.instant('actions.remove'),
        undefined,
        'dialog-danger',
      )
      .subscribe((value) => {
        if (value) {
          this.getCurrentRefObjectPermissions()?.splice(0, this.getCurrentRefObjectPermissions().length);
          if (this.filterPaymentAccounts?.length) {
            this.filterPaymentAccounts.forEach((item) => {
              const indexOfPaymentAccount = this.getCurrentPaymentAccountPermissions().findIndex(
                (paymentAccount) => paymentAccount.paymentAccountId === item.id,
              );

              this.getCurrentPaymentAccountPermissions()?.splice(indexOfPaymentAccount, 1);
            });
          }
        }
      });
  }

  openGrantUserAccessComponent(): void {
    this.dialogRef = this.dialog.open(GrantUserAccessComponent, {
      width: '384px',
    });
  }

  public refObjectPermissionChange(permission: UserRefObjPermissionsEnum, checked: boolean): void {
    this.filterRefObjectsPermissionsArray(this.getCurrentRefObjectPermissions(true), permission, checked);

    if (this.refObjectPermissionsAreEmpty) {
      this.clearRefObjectsPermissionsArray();
      this.getCurrentPaymentAccountPermissions().length = 0;
    }

    this.detectChangedUserRight();
  }

  private detectChangedUserRight(): void {
    const initailRight = this.originalUsersRightsInitial.find(
      (right) => right.userId === this.selectedUserId,
    );
    const currentRight = this.originalUsersRights.find((right) => right.userId === this.selectedUserId);

    const uniqueSet = new Set(this.changedPermissionsUserIds);
    if (JSON.stringify(initailRight) !== JSON.stringify(currentRight)) {
      uniqueSet.add(this.selectedUserId);
    } else {
      uniqueSet.delete(this.selectedUserId);
    }

    this.changedPermissionsUserIds = Array.from(uniqueSet);
  }

  private clearRefObjectsPermissionsArray(): void {
    const refObjRights = this.originalUsersRights?.find(
      (user) => user.userId === this.selectedUserId,
    )?.refObjectRights;

    const indexOfEmptyPermissions = refObjRights.findIndex((item) => !item.permissions?.length);

    refObjRights?.splice(indexOfEmptyPermissions, 1);
  }

  public paymentPermissionChange(paymentAccountId: number, paymentAccountType: PaymentAccountType): void {
    this.setPermissionToPaymentAccount(paymentAccountId, paymentAccountType);
    this.detectChangedUserRight();
  }

  private setPermissionToPaymentAccount(
    paymentAccountId: number,
    paymentAccountType: PaymentAccountType,
  ): void {
    const paymentAccountValue: PaymentAccountObjKeys = {
      paymentAccountId,
      paymentAccountType,
      permissions: [UserPermissionsEnum.READ],
    };

    this.filterPaymentAccountsPermissionsArray(
      this.getCurrentPaymentAccountPermissions(),
      paymentAccountValue,
    );
  }

  checkRefObjectPermission(permission: UserRefObjPermissionsEnum): boolean {
    return this.getCurrentRefObjectPermissions()?.includes(permission);
  }

  checkPaymentAccountPermission(paymentAccountId: number): boolean {
    return this.getCurrentPaymentAccountPermissions()?.some(
      (paymentAccount) => paymentAccount.paymentAccountId === paymentAccountId,
    );
  }

  private getCurrentRefObjectPermissions(createNewPermissionObj = false): string[] {
    const refObjRights = this.originalUsersRights.find(
      (user) => user.userId === this.selectedUserId,
    )?.refObjectRights;
    let rightsForSelectedUnit = refObjRights?.find((item) => item.refObjectId === this.selectedRefObjectId);

    if (!rightsForSelectedUnit && createNewPermissionObj) {
      rightsForSelectedUnit = {
        refObjectId: this.selectedRefObjectId,
        permissions: [],
      };

      refObjRights?.push(rightsForSelectedUnit);
    }

    return rightsForSelectedUnit?.permissions;
  }

  private getCurrentPaymentAccountPermissions(): PaymentAccountObjKeys[] {
    const paymentAccountRights: PaymentAccountObjKeys[] = this.originalUsersRights.find(
      (user) => user.userId === this.selectedUserId,
    )?.paymentAccountRights;

    return paymentAccountRights;
  }

  private filterPaymentAccountsPermissionsArray(
    arr: PaymentAccountObjKeys[],
    value: PaymentAccountObjKeys,
  ): void {
    const existingIndex = arr?.findIndex((item) => item.paymentAccountId === value.paymentAccountId);

    if (existingIndex === -1) {
      arr?.push(value);
    } else {
      arr?.splice(existingIndex, 1);
    }
  }

  private filterRefObjectsPermissionsArray(
    arr: string[],
    permission: UserRefObjPermissionsEnum,
    checked: boolean,
  ) {
    const uniqueSet = new Set(arr);
    const elementIndex = this.refObjectPermissionsList.findIndex((item) => item.id === permission);

    const processPermission = (value: string, check: boolean) => {
      if (check) {
        uniqueSet.add(value);
      } else {
        uniqueSet.delete(value);
      }
    };

    for (
      let i = elementIndex;
      checked ? i >= 0 : i < this.refObjectPermissionsList.length;
      checked ? (i -= 1) : (i += 1)
    ) {
      processPermission(this.refObjectPermissionsList[i].id, checked);
    }

    arr.splice(0, arr.length, ...Array.from(uniqueSet));
  }

  public selectUser(id: number = null) {
    if (id === this.selectedUserId) {
      return;
    }
    this.userService
      .selectUserRightsById(id)
      .pipe(
        untilDestroyed(this),
        take(1),
        filter((rights) => !rights),
      )
      .subscribe(() => {
        this.userService.fetchSingleUserRightsWithId(id);
      });

    this.selectedUserId = id;
  }

  private resetPermissions(): void {
    this.originalUsersRights = JSON.parse(JSON.stringify(this.originalUsersRightsInitial));
  }

  onSelectRefObject(refObject: RefObject): void {
    this.resetPermissions();
    this.selectedRefObjectId = refObject?.id || null;
    this.changedPermissionsUserIds = [];
  }

  public savePermissions(): void {
    const changedUserRights = this.changedPermissionsUserIds
      .map((userId) => this.originalUsersRights.find((right) => right.userId === userId))
      .filter((updatedRight) => updatedRight !== undefined);

    this.store.dispatch(
      UsersActions.BatchUsersRightsUpdate({
        rightsForUsers: changedUserRights,
      }),
    );
  }

  public confirmRedirect(): boolean | Observable<boolean> {
    if (this.changedPermissionsUserIds?.length) {
      return this.confirmDialogService
        .open(
          this.translateService.instant('userRights.confirmRedirectText'),
          this.translateService.instant('actions.remove'),
          undefined,
          'dialog-danger',
        )
        .pipe(
          map((value) => {
            return Boolean(value);
          }),
        );
    }

    return true;
  }
}
