import {Component, OnInit} from '@angular/core';
import {RefObject, User} from '@app/core/models';
import {Store} from '@ngrx/store';
import {UsersActions, UsersState} from '@app/core/entities/users';
import {getUsersAll, getUsersRights} from '@app/core/entities';
import {Subscription} from 'rxjs';
import {UserPermissionsEnum, UserRefObjPermissionsEnum, UserRights} from '@app/core/models/userRights.model';
import {ApiService} from '@app/core/services';
import {FormBuilder, FormGroup} from '@angular/forms';

interface FormattedUsersRights {
  refObjectRights: {[refObjId: number]: {[permission: string]: User[]}};
  paymentAccountRights: {[paymentAccountId: number]: {[permission: string]: User[]}};
}

@Component({
  selector: 'do-users',
  templateUrl: './users-rights.component.html',
  styleUrls: ['./users-rights.component.scss']
})
export class UsersRightsComponent implements OnInit {
  selectedRefObjectId: number;
  selectedPaymentAccountId: number;
  formGroup: FormGroup;

  users: User[];
  refObjects: RefObject[];
  isUsersLoading = false;
  isRightsLoading = false;
  isPaymentAccRightsLoading = false;
  private subscription: Subscription = new Subscription();
  private arePermissionsChanged = false;

  formattedUsersRights: FormattedUsersRights = {
    refObjectRights: {},
    paymentAccountRights: {}
  };
  originalUsersRights: UserRights[] = [];

  refObjectPermissionsList = [
    {id: UserRefObjPermissionsEnum.READ, name: 'Read'},
    {id: UserRefObjPermissionsEnum.WRITE, name: 'Write'},
    {id: UserRefObjPermissionsEnum.CREATE, name: 'Create'},
    {id: UserRefObjPermissionsEnum.DELETE, name: 'Delete'},
    {id: UserRefObjPermissionsEnum.ADMINISTRATION, name: 'Administrate'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT, name: 'Vorerfassung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT, name: 'Detailerfassung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE, name: 'RE-Prüfung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT, name: 'Freigabe'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_PAY, name: 'Zahlung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_REVIEW, name: 'Auswertung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_EXPORT, name: 'BuHa-Review'},
  ];
  permissionsList = [
    {id: UserPermissionsEnum.READ, name: 'Read'},
    {id: UserPermissionsEnum.WRITE, name: 'Write'},
    {id: UserPermissionsEnum.CREATE, name: 'Create'},
    {id: UserPermissionsEnum.DELETE, name: 'Delete'},
    {id: UserPermissionsEnum.ADMINISTRATION, name: 'Administrate'},
  ];

  constructor(
    private store: Store<UsersState>,
    private apiService: ApiService,
    private fb: FormBuilder
  ) {
    this.formGroup = this.fb.group({
      refObjectId: [null],
      paymentAccountId: [null]
    });
  }

  ngOnInit() {
    this.dispatchUsersLoad();
    this.apiService.getAllRefObjects().subscribe(data => this.refObjects = data);

    const usersSubscription = this.store.select(getUsersAll).subscribe(users => {
      this.users = users;
      if (users && users.length) {
        this.isUsersLoading = false;
      }
    });
    const usersRightsSubscription = this.store.select(getUsersRights).subscribe(usersRights => {
      if (usersRights && usersRights.length) {
        this.originalUsersRights = usersRights;
        this.populateFormattedUserRights(usersRights);
        this.isRightsLoading = false;
      }
    });
    this.subscription.add(usersSubscription);
    this.subscription.add(usersRightsSubscription);
  }

  private clearFormattedUsersRights() {
    this.formattedUsersRights = {
      refObjectRights: {},
      paymentAccountRights: {}
    };
  }

  onSave() {
    this.store.dispatch(UsersActions.BatchUsersRightsUpdate({
      rightsForUsers: this.originalUsersRights
    }));
    this.isRightsLoading = true;
    this.arePermissionsChanged = false;
  }

  populateFormattedUserRights(usersRights: UserRights[]) {
    this.clearFormattedUsersRights();
    usersRights.forEach(userRight => {
      this.populate(userRight, 'paymentAccountRights');
      this.populate(userRight, 'refObjectRights');
    });

  }
  onPermissionChange(users: User[], permissionId: UserRefObjPermissionsEnum, type: keyof FormattedUsersRights) {
    this.arePermissionsChanged = true;
    users.forEach(user => {
      const foundOriginalUserRights = this.originalUsersRights
        .find(originalUserRights => originalUserRights.userId === user.id);
      if (type === 'refObjectRights' && this.selectedRefObjectId) {
        this.filterOriginalRefObjectRights(permissionId);
        if (!foundOriginalUserRights.refObjectRights) {
          foundOriginalUserRights.refObjectRights = [];
        }
        const foundRefObjectRight = foundOriginalUserRights.refObjectRights
          .find(refObjectRight => refObjectRight.refObjectId === this.selectedRefObjectId);
        if (foundRefObjectRight) {
          foundRefObjectRight.permissions = [...foundRefObjectRight.permissions, permissionId];
        } else {
          foundOriginalUserRights.refObjectRights.push({
            refObjectId: this.selectedRefObjectId, permissions: [permissionId]
          });
        }
      }

      if (type === 'paymentAccountRights' && this.selectedPaymentAccountId) {
        this.filterOriginalPaymentAccountRights(permissionId);
        if (!foundOriginalUserRights.paymentAccountRights) {
          foundOriginalUserRights.paymentAccountRights = [];
        }
        const foundPaymentAccountRight = foundOriginalUserRights.paymentAccountRights
          .find(paymentAccountRight => paymentAccountRight.paymentAccountId === this.selectedPaymentAccountId);
        if (foundPaymentAccountRight) {
          foundPaymentAccountRight.permissions = [...foundPaymentAccountRight.permissions, permissionId];
        } else {
          foundOriginalUserRights.paymentAccountRights.push({
            paymentAccountId: this.selectedPaymentAccountId, permissions: [permissionId]
          });
        }
      }
    });
  }

  onSelectRefObject(refObject) {
    this.arePermissionsChanged = false;
    if (refObject && refObject.id && !this.isUsersLoading) {
      this.dispatchBatchUsersRightsLoad(this.users);
      this.selectedPaymentAccountId = null;
      this.selectedRefObjectId = refObject.id;
    } else {
      this.selectedRefObjectId = null;
    }
  }
  onSelectPaymentAccount(paymentAccount) {
    this.arePermissionsChanged = false;
    if (paymentAccount && paymentAccount.id && !this.isUsersLoading) {
      this.isPaymentAccRightsLoading = true;
      this.selectedPaymentAccountId = paymentAccount.id;
      // to prevent bug with all tags popups raising
      setTimeout(() => this.isPaymentAccRightsLoading = false, 200);
    } else {
      this.selectedPaymentAccountId = null;
    }
  }


  private dispatchUsersLoad() {
    if (!this.isUsersLoading) {
      this.isUsersLoading = true;
      this.store.dispatch(UsersActions.UsersLoad());
    }
  }

  private dispatchBatchUsersRightsLoad(users: User[]) {
    if (!this.isRightsLoading) {
      this.isRightsLoading = true;
      this.store.dispatch(UsersActions.BatchUsersRightsLoad({users}));
    }
  }

  private populate(userRight, type: keyof FormattedUsersRights) {
    const foundUser = this.users.find(user => user.id === userRight.userId);
    if (foundUser) {
      const rightIdentifier = type === 'paymentAccountRights' ? 'paymentAccountId' : 'refObjectId';
      userRight[type].forEach(rightsItemOfType => {
        rightsItemOfType.permissions.forEach(permission => {
          if (
            this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]]
            && this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission]
          ) {
            if (
              !this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission]
                .find(user => user.id === foundUser.id)
            ) {
              this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission].push(foundUser);
            }
          } else {
            if (this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]]) {
              this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission] = [foundUser];
            } else {
              this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]] = {};
              this.formattedUsersRights[type][rightsItemOfType[rightIdentifier]][permission] = [foundUser];
            }
          }
        });
      });
    }
  }

  private filterOriginalPaymentAccountRights(permissionId: string) {
    this.originalUsersRights.forEach(userRights => {
      if (userRights.paymentAccountRights) {
        const foundPaymentAccountRight = userRights.paymentAccountRights
          .find(paymentAccountRight => paymentAccountRight.paymentAccountId === this.selectedPaymentAccountId);
        if (foundPaymentAccountRight) {
          foundPaymentAccountRight.permissions = foundPaymentAccountRight.permissions.filter(permission => permission !== permissionId);
        }
      }
    });
  }
  private filterOriginalRefObjectRights(permissionId) {
    this.originalUsersRights.forEach(userRights => {
      if (userRights.refObjectRights) {
        const foundRefObjectRight = userRights.refObjectRights
          .find(refObjectRight => refObjectRight.refObjectId === this.selectedRefObjectId);
        if (foundRefObjectRight) {
          foundRefObjectRight.permissions = foundRefObjectRight.permissions.filter(permission => permission !== permissionId);
        }
      }
    });
  }
}
