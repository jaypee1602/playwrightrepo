import { FormService } from '@app/shared/services/local';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import {
  BankAccount,
  CashBook,
  PaymentAccountRights,
  RefObject,
  User,
  UserPermissionsEnum,
  UserRefObjPermissionsEnum,
  UserRights,
  UserRole,
} from '@app/shared/models';
import { Store } from '@ngrx/store';
import { UsersActions, UsersState } from '@app/store/entities/users';
import { getRightsIsLoading, getUsersAll, getUsersRights } from '@app/store/entities';
import { Observable } from 'rxjs';
import { distinctUntilChanged, tap } from 'rxjs/operators';
import cloneDeep from 'lodash/cloneDeep';
import isEqual from 'lodash/isEqual';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FormControl } from '@angular/forms';

interface FormattedUsersRights {
  refObjectRights: { [refObjId: number]: { [permission: string]: User[] } };
  paymentAccountRights: {
    [paymentAccountId: number]: { [permission: string]: User[] };
  };
}

declare type PermissionType = 'general' | 'incoming' | 'outgoing' | 'contract' | 'important';

enum UsersRightsType {
  RefObjectType = 'refObjectRights',
  PaymentAccountType = 'paymentAccountRights',
}

@UntilDestroy()
@Component({
  selector: 'do-users',
  templateUrl: './users-rights.component.html',
  styleUrls: ['./users-rights.component.scss'],
})
export class UsersRightsComponent implements OnInit {
  selectedRefObjectId: number;

  selectedPaymentAccountId: number;

  selectedPaymentAccountType: string = null;

  users: User[];

  isRightsLoading$: Observable<boolean>;

  isPaymentAccRightsLoading = false;

  private userRightsHash: number = null;

  arePermissionsChanged = false;

  showDropdowns = false;

  paymentAccountPermissionCtrl: FormControl = new FormControl();

  refObjectPermissionCtrl: FormControl = new FormControl();

  formattedUsersRights: FormattedUsersRights = {
    refObjectRights: {},
    paymentAccountRights: {},
  };

  originalUsersRights: UserRights[] = [];

  lastUserWithAdminRole: UserRights;

  selectedPermissionsType: PermissionType = 'general';

  usersRightsType: typeof UsersRightsType = UsersRightsType;

  permissionTypesList = [
    {
      id: 'general',
      name: this.translateService.instant('views.permissions.general'),
    },

    {
      id: 'contract',
      name: this.translateService.instant('views.permissions.contract'),
    },

    {
      id: 'incoming',
      name: this.translateService.instant('views.permissions.incomingInvoice'),
    },

    {
      id: 'outgoing',
      name: this.translateService.instant('views.permissions.outgoingInvoice'),
    },
    {
      id: 'important',
      name: this.translateService.instant('views.permissions.importantDocument'),
    },
  ];

  refObjectPermissionsList = [
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.preRecording'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.detailedEntry'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE,
      name: this.translateService.instant('views.permissions.invoiceVerification'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT,
      name: this.translateService.instant('views.permissions.share'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_REVIEW,
      name: this.translateService.instant('views.permissions.auswertung'),
    },
    {
      id: UserRefObjPermissionsEnum.INFO_UNIT_EXPORT,
      name: this.translateService.instant('views.permissions.buHaReview'),
    },
  ];

  incomingInvoicePermissionsList = [
    {
      id: UserRefObjPermissionsEnum.INCOMING_INVOICE_PRE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.preRecording'),
    },
    {
      id: UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.detailedEntry'),
    },
    {
      id: UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE,
      name: this.translateService.instant('views.permissions.invoiceVerification'),
    },
    {
      id: UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT,
      name: this.translateService.instant('views.permissions.share'),
    },
  ];

  outgoingInvoicePermissionsList = [
    {
      id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_PRE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.preRecording'),
    },
    {
      id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.detailedEntry'),
    },
    {
      id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_VALIDATE,
      name: this.translateService.instant('views.permissions.invoiceVerification'),
    },
    {
      id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_APPROVE_PAYMENT,
      name: this.translateService.instant('views.permissions.share'),
    },
  ];

  contractPermissionsList = [
    {
      id: UserRefObjPermissionsEnum.CONTRACT_PRE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.preRecording'),
    },
    {
      id: UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.detailedEntry'),
    },
    {
      id: UserRefObjPermissionsEnum.CONTRACT_VALIDATE,
      name: this.translateService.instant('views.permissions.invoiceVerification'),
    },
    {
      id: UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT,
      name: this.translateService.instant('views.permissions.share'),
    },
  ];

  importantDocumentPermissionsList = [
    {
      id: UserRefObjPermissionsEnum.IMPORTANT_DOCUMENT_PRE_ASCERTAINMENT,
      name: this.translateService.instant('views.permissions.preRecording'),
    },
  ];

  permissionsList = [
    {
      id: UserPermissionsEnum.READ,
      name: this.translateService.instant('views.permissions.read'),
    },
    {
      id: UserPermissionsEnum.WRITE,
      name: this.translateService.instant('views.permissions.write'),
    },
    {
      id: UserPermissionsEnum.CREATE,
      name: this.translateService.instant('views.permissions.create'),
    },
    {
      id: UserPermissionsEnum.DELETE,
      name: this.translateService.instant('views.permissions.delete'),
    },
    // it's commented because we not allow to explicitly grant administrative rights to anyone except admin
    // {id: UserPermissionsEnum.ADMINISTRATION, name: 'Administrate'},
  ];

  constructor(
    private store: Store<UsersState>,
    private translateService: TranslateService,
    private formService: FormService,
  ) {
    this.isRightsLoading$ = this.store.select(getRightsIsLoading);
    this.store
      .select(getUsersAll)
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
        if (users && users.length) {
          this.dispatchBatchUsersRightsLoad(this.users);
        }
      });

    this.store
      .select(getUsersRights)
      .pipe(
        untilDestroyed(this),
        tap((usersRights: UserRights[]) => {
          if (usersRights && usersRights.length) {
            this.lastUserWithAdminRole = this.getLastUserWithAdminRole(usersRights);
          }
        }),
        distinctUntilChanged(this.compareChanges),
      )
      .subscribe((usersRights: UserRights[]) => {
        if (usersRights && usersRights.length) {
          this.originalUsersRights = usersRights.map((right) => cloneDeep(right));
          this.populateFormattedUserRights(this.originalUsersRights);
          this.resetPermissionsIsChanged();
        }
      });
  }

  ngOnInit(): void {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  private clearFormattedUsersRights() {
    this.formattedUsersRights = {
      refObjectRights: {},
      paymentAccountRights: {},
    };
  }

  private resetPermissionType() {
    this.selectedPermissionsType = 'general';
  }

  onSave(): void {
    this.store.dispatch(
      UsersActions.BatchUsersRightsUpdate({
        rightsForUsers: this.originalUsersRights,
      }),
    );
    this.resetPermissionsIsChanged();
  }

  getPermissionsArray(
    type: PermissionType = this.selectedPermissionsType,
  ): Array<{ id: UserRefObjPermissionsEnum; name: string }> {
    return {
      general: this.refObjectPermissionsList,
      incoming: this.incomingInvoicePermissionsList,
      outgoing: this.outgoingInvoicePermissionsList,
      contract: this.contractPermissionsList,
      important: this.importantDocumentPermissionsList,
    }[type];
  }

  removePermission(
    selectedUser: User,
    permissionId: UserRefObjPermissionsEnum,
    rightIdentifier: string,
    type: keyof FormattedUsersRights,
  ): void {
    const users = this.formattedUsersRights[type][rightIdentifier][permissionId] || [];
    this.formattedUsersRights[type][rightIdentifier][permissionId] = users.filter(
      (user) => user?.id !== selectedUser?.id,
    );
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    type === 'refObjectRights'
      ? this.filterOriginalRefObjectRights(permissionId)
      : this.filterOriginalPaymentAccountRights(permissionId);
    this.detectChanges();
  }

  onPermissionChange(
    selectedUser: User,
    permissionId: UserRefObjPermissionsEnum,
    type: keyof FormattedUsersRights,
    htmlInputElement: HTMLInputElement,
  ): void {
    const inputElement = htmlInputElement;
    inputElement.value = null;
    this.refObjectPermissionCtrl.reset();
    this.paymentAccountPermissionCtrl.reset();
    let selectedUsers;
    if (type === UsersRightsType.RefObjectType && this.selectedRefObjectId) {
      selectedUsers = this.formattedUsersRights?.[type]?.[this.selectedRefObjectId]?.[permissionId] || [];
      this.changeUsersRights(type, this.selectedRefObjectId, permissionId, selectedUser);
    } else if (type === UsersRightsType.PaymentAccountType && this.selectedPaymentAccountId) {
      selectedUsers =
        this.formattedUsersRights?.[type]?.[this.selectedPaymentAccountId]?.[permissionId] || [];
      this.changeUsersRights(type, this.selectedPaymentAccountId, permissionId, selectedUser);
    }
    this.setPermissions([selectedUser, ...selectedUsers], permissionId, type);
  }

  onSelectRefObject(refObject: RefObject): void {
    this.showDropdowns = false;
    this.resetPermissionType();
    this.arePermissionsChanged = false;

    // this guard prevents tag dropdowns from opening on refObject changes
    setTimeout(() => {
      this.showDropdowns = true;
    }, 500);

    if (refObject?.id) {
      this.selectedPaymentAccountId = null;
      this.selectedRefObjectId = refObject.id;
    } else {
      this.selectedRefObjectId = null;
    }
  }

  onSelectPaymentAccount(paymentAccount: BankAccount | CashBook): void {
    this.arePermissionsChanged = false;

    if (paymentAccount && paymentAccount.id) {
      this.isPaymentAccRightsLoading = true;
      this.selectedPaymentAccountId = paymentAccount.id;
      this.selectedPaymentAccountType = paymentAccount.accountType;
      // to prevent bug with all tags popups raising
      setTimeout(() => {
        this.isPaymentAccRightsLoading = false;
      }, 200);
    } else {
      this.selectedPaymentAccountId = null;
      this.selectedPaymentAccountType = null;
    }
  }

  saveUserRoles(userRights: UserRights): void {
    this.store.dispatch(UsersActions.UpdateUserRights({ userRights }));
  }

  private setPermissions(
    users: User[],
    permissionId: UserRefObjPermissionsEnum,
    type: keyof FormattedUsersRights,
  ): void {
    users?.forEach((user) => {
      const foundOriginalUserRights = this.originalUsersRights.find(
        (originalUserRights) => originalUserRights.userId === user.id,
      );

      if (type === UsersRightsType.RefObjectType && this.selectedRefObjectId) {
        if (!foundOriginalUserRights.refObjectRights) {
          foundOriginalUserRights.refObjectRights = [];
        }
        const foundRefObjectRight = foundOriginalUserRights.refObjectRights.find(
          (refObjectRight) => refObjectRight.refObjectId === this.selectedRefObjectId,
        );
        if (foundRefObjectRight) {
          foundRefObjectRight.permissions = [...foundRefObjectRight.permissions, permissionId];
        } else {
          foundOriginalUserRights.refObjectRights.push({
            refObjectId: this.selectedRefObjectId,
            permissions: [permissionId],
          });
        }
      }

      if (type === UsersRightsType.PaymentAccountType && this.selectedPaymentAccountId) {
        if (!foundOriginalUserRights.paymentAccountRights) {
          foundOriginalUserRights.paymentAccountRights = [];
        }
        const foundPaymentAccountRight = foundOriginalUserRights.paymentAccountRights.find(
          ({ paymentAccountId, paymentAccountType }) =>
            paymentAccountId === this.selectedPaymentAccountId &&
            paymentAccountType === this.selectedPaymentAccountType,
        );
        if (foundPaymentAccountRight) {
          foundPaymentAccountRight.permissions = [...foundPaymentAccountRight.permissions, permissionId];
        } else {
          const paymentAccountRights = {
            paymentAccountId: this.selectedPaymentAccountId,
            permissions: [permissionId],
          } as PaymentAccountRights;
          foundOriginalUserRights.paymentAccountRights.push(paymentAccountRights);
        }
      }
    });
    this.detectChanges();
  }

  private changeUsersRights(
    type: keyof FormattedUsersRights,
    rightIdentifier: number,
    permissionId: UserRefObjPermissionsEnum,
    user: User,
  ) {
    if (!this.formattedUsersRights[type][rightIdentifier]) {
      this.formattedUsersRights[type] = {
        ...this.formattedUsersRights[type],
        [rightIdentifier]: {},
      };
    }
    const users = this.formattedUsersRights[type][rightIdentifier][permissionId] || [];
    this.formattedUsersRights[type][rightIdentifier][permissionId] = [...users, user];
  }

  private populateFormattedUserRights(usersRights: UserRights[]): void {
    this.clearFormattedUsersRights();
    usersRights.forEach((userRight) => {
      this.populate(userRight, UsersRightsType.PaymentAccountType);
      this.populate(userRight, UsersRightsType.RefObjectType);
    });
  }

  private dispatchBatchUsersRightsLoad(users: User[]): void {
    this.store.dispatch(UsersActions.BatchUsersRightsLoad({ users }));
  }

  private populate(userRight: UserRights, type: keyof FormattedUsersRights): void {
    const foundUser = this.users.find((user) => user.id === userRight.userId);
    if (foundUser) {
      const rightIdentifier =
        type === UsersRightsType.PaymentAccountType ? 'paymentAccountId' : 'refObjectId';
      userRight[type].forEach((rightsItemOfType) => {
        rightsItemOfType.permissions.forEach((permission) => {
          if (
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]] &&
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission]
          ) {
            if (
              !this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission].find(
                (user) => user.id === foundUser.id,
              )
            ) {
              this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission].push(foundUser);
            }
          } else if (this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]]) {
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission] = [foundUser];
          } else {
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]] = {};
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission] = [foundUser];
          }
        });
      });
    }
  }

  private filterOriginalPaymentAccountRights(permissionId: UserRefObjPermissionsEnum): void {
    this.originalUsersRights.forEach((userRights) => {
      if (userRights.paymentAccountRights) {
        const foundPaymentAccountRight = userRights.paymentAccountRights.find(
          ({ paymentAccountId, paymentAccountType }) =>
            paymentAccountId === this.selectedPaymentAccountId &&
            paymentAccountType === this.selectedPaymentAccountType,
        );
        if (foundPaymentAccountRight) {
          foundPaymentAccountRight.permissions = foundPaymentAccountRight.permissions.filter(
            (permission) => permission !== permissionId,
          );
        }
      }
    });
  }

  private filterOriginalRefObjectRights(permissionId: UserRefObjPermissionsEnum): void {
    this.originalUsersRights.forEach((userRights) => {
      if (userRights.refObjectRights) {
        const foundRefObjectRight = userRights.refObjectRights.find(
          (refObjectRight) => refObjectRight.refObjectId === this.selectedRefObjectId,
        );
        if (foundRefObjectRight) {
          foundRefObjectRight.permissions = foundRefObjectRight.permissions.filter(
            (permission) => permission !== permissionId,
          );
        }
      }
    });
  }

  private resetPermissionsIsChanged() {
    this.arePermissionsChanged = false;
    this.storeHash();
  }

  private storeHash() {
    this.userRightsHash = this.getHash();
  }

  private getHash() {
    return this.originalUsersRights.reduce(
      (acc, rightObj) => acc + this.formService.createValueHashIgnoringNestedArrayOrder(rightObj),
      0,
    );
  }

  private detectChanges() {
    this.arePermissionsChanged = this.userRightsHash !== this.getHash();
  }

  private compareChanges(prev: UserRights[], curr: UserRights[]): boolean {
    // compare only fields which we edit on permissions block (not includes roles changes)
    const newPrev = prev.map(({ userId, refObjectRights, paymentAccountRights }) => ({
      userId,
      refObjectRights,
      paymentAccountRights,
    }));
    const currNew = curr.map(({ userId, refObjectRights, paymentAccountRights }) => ({
      userId,
      refObjectRights,
      paymentAccountRights,
    }));
    return isEqual(newPrev, currNew);
  }

  private getLastUserWithAdminRole(usersRights: UserRights[]): UserRights {
    const usersWithAdminRole = usersRights.filter((user) => user?.roles?.includes(UserRole.ADMIN));
    return usersWithAdminRole.length > 1 ? null : usersWithAdminRole[usersWithAdminRole.length - 1];
  }
}
