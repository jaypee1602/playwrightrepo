import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { routesList } from '@app/shared/constants';
import {
  RefObject,
  User,
  UserPermissionsEnum,
  UserRefObjPermissionsEnum,
  UserRights,
} from '@app/shared/models';
import { ConfirmDialogService } from '@app/shared/services/local';
import { getPaymentsAll } from '@app/store/entities/payments';
import { UsersActions, UsersState, getUsersAll, getUsersRights } from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import cloneDeep from 'lodash/cloneDeep';
import { Observable, map } from 'rxjs';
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

  public selectedUserId: number = null;

  public selectedRefObjectId: number = null;

  public userPermissions = UserPermissionsEnum;

  public arePermissionsChanged = false;

  private paymentAccounts$ = this.store.select(getPaymentsAll);

  public paymentAccounts = [];

  public routesList = routesList;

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

  constructor(
    private store: Store<UsersState>,
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
  ) {}

  ngOnInit(): void {
    this.store
      .select(getUsersAll)
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
        this.selectedUserId = this.users?.[0]?.id;
        if (users?.length) {
          this.dispatchBatchUsersRightsLoad(this.users);
        }
      });

    this.store
      .select(getUsersRights)
      .pipe(untilDestroyed(this))
      .subscribe((usersRights: UserRights[]) => {
        if (usersRights?.length) {
          this.originalUsersRightsInitial = usersRights.map((right) => cloneDeep(right));
          this.originalUsersRights = JSON.parse(JSON.stringify(this.originalUsersRightsInitial));
        }
      });

    this.paymentAccounts$.pipe(untilDestroyed(this)).subscribe((paymentAccounts) => {
      this.paymentAccounts = paymentAccounts;
    });
  }

  private dispatchBatchUsersRightsLoad(users: User[]): void {
    this.store.dispatch(UsersActions.BatchUsersRightsLoad({ users }));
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
              this.getCurrentPaymentAccountPermissions(item.id)?.splice(
                0,
                this.getCurrentPaymentAccountPermissions(item.id).length,
              );
            });
          }
          this.permissionsChangeState(true);
        }
      });
  }

  private permissionsChangeState(state = true) {
    this.arePermissionsChanged = state;
  }

  openGrantUserAccessComponent(): void {
    this.dialogRef = this.dialog.open(GrantUserAccessComponent, {
      width: '384px',
    });
  }

  refObjectPermissionChange(permission: UserRefObjPermissionsEnum): void {
    this.permissionsChangeState(true);
    this.toggleArray(this.getCurrentRefObjectPermissions(), permission);
  }

  paymentPermissionChange(bankId: number): void {
    this.permissionsChangeState(true);
    this.setPermissionToPaymentAccount(bankId);
  }

  private setPermissionToPaymentAccount(bankId): void {
    this.toggleArray(this.getCurrentPaymentAccountPermissions(bankId), UserPermissionsEnum.READ);
  }

  checkRefObjectPermission(permission: UserRefObjPermissionsEnum): boolean {
    return this.getCurrentRefObjectPermissions()?.includes(permission);
  }

  checkPaymentAccountPermission(paymentAccountId: number): boolean {
    return this.getCurrentPaymentAccountPermissions(paymentAccountId)?.includes(UserPermissionsEnum.READ);
  }

  private getCurrentRefObjectPermissions() {
    const refObjRights = this.originalUsersRights.find(
      (user) => user.userId === this.selectedUserId,
    )?.refObjectRights;
    let rightsForSelectedUnit = refObjRights?.find((item) => item.refObjectId === this.selectedRefObjectId);

    if (!rightsForSelectedUnit) {
      rightsForSelectedUnit = {
        refObjectId: this.selectedRefObjectId,
        permissions: [],
      };

      refObjRights?.push(rightsForSelectedUnit);
    }

    return rightsForSelectedUnit?.permissions;
  }

  private getCurrentPaymentAccountPermissions(paymentAccountId: number) {
    const paymentAccountRights = this.originalUsersRights.find(
      (user) => user.userId === this.selectedUserId,
    )?.paymentAccountRights;
    const paymentAccount = paymentAccountRights?.find((item) => item.paymentAccountId === paymentAccountId);
    return paymentAccount?.permissions;
  }

  private toggleArray(arr: any[], permission: UserPermissionsEnum | UserRefObjPermissionsEnum) {
    const uniqueSet = new Set(arr);
    if (uniqueSet.has(permission)) {
      uniqueSet.delete(permission);
    } else {
      uniqueSet.add(permission);
    }

    const finalArray = Array.from(uniqueSet);

    arr?.splice(0, arr.length);
    arr?.push(...finalArray);
  }

  public selectUser(id: number = null) {
    this.selectedUserId = id;
  }

  private resetPermissions(): void {
    this.originalUsersRights = JSON.parse(JSON.stringify(this.originalUsersRightsInitial));
  }

  onSelectRefObject(refObject: RefObject): void {
    this.resetPermissions();
    this.permissionsChangeState(false);
    this.selectedRefObjectId = refObject?.id || null;
  }

  public savePermissions(): void {
    this.permissionsChangeState(false);
    this.store.dispatch(
      UsersActions.BatchUsersRightsUpdate({
        rightsForUsers: this.originalUsersRights,
      }),
    );
  }

  public confirmRedirect(): boolean | Observable<boolean> {
    if (this.arePermissionsChanged) {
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
