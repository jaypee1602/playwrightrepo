import {Component, OnInit} from '@angular/core';
import {User} from '@app/core/models';
import {Store} from '@ngrx/store';
import {UsersActions, UsersState} from '@app/core/entities/users';
import {getRightsIsLoading, getUsersAll, getUsersRights} from '@app/core/entities';
import {Observable, Subscription} from 'rxjs';
import {UserPermissionsEnum, UserRefObjPermissionsEnum, UserRights} from '@app/core/models';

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
  selectedPaymentAccountType: string = null;

  users: User[];
  isRightsLoading$: Observable<boolean>;

  isPaymentAccRightsLoading = false;
  private subscription: Subscription = new Subscription();
  arePermissionsChanged = false;
  showDropdowns = false;

  formattedUsersRights: FormattedUsersRights = {
    refObjectRights: {},
    paymentAccountRights: {}
  };
  originalUsersRights: UserRights[] = [];

  selectedPermissionsType = 'general';

  permisionTypesList = [
    {id: 'general', name: 'General'},
    {id: 'contract', name: 'Vertrag'},
    {id: 'incoming', name: 'Eingangsrechnung'},
    {id: 'outgoing', name: 'Ausgangsrechnung'},
  ];

  refObjectPermissionsList = [
    // it's commented because we not allow to explicitly grant administrative rights to anyone except admin
    // {id: UserRefObjPermissionsEnum.ADMINISTRATION, name: 'Administrate'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_PRE_ASCERTAINMENT, name: 'Vorerfassung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_ASCERTAINMENT, name: 'Detailerfassung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_VALIDATE, name: 'RE-Prüfung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_APPROVE_PAYMENT, name: 'Freigabe'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_PAY, name: 'Zahlung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_REVIEW, name: 'Auswertung'},
    {id: UserRefObjPermissionsEnum.INFO_UNIT_EXPORT, name: 'BuHa-Review'},
  ];

  incomingInvoicePermissionsList = [
    {id: UserRefObjPermissionsEnum.INCOMING_INVOICE_PRE_ASCERTAINMENT, name: 'Vorerfassung'},
    {id: UserRefObjPermissionsEnum.INCOMING_INVOICE_ASCERTAINMENT, name: 'Detailerfassung'},
    {id: UserRefObjPermissionsEnum.INCOMING_INVOICE_VALIDATE, name: 'RE-Prüfung'},
    {id: UserRefObjPermissionsEnum.INCOMING_INVOICE_APPROVE_PAYMENT, name: 'Freigabe'},
    {id: UserRefObjPermissionsEnum.INCOMING_INVOICE_PAY, name: 'Zahlung'},
  ];

  outgoingInvoicePermissionsList = [
    {id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_PRE_ASCERTAINMENT, name: 'Vorerfassung'},
    {id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_ASCERTAINMENT, name: 'Detailerfassung'},
    {id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_VALIDATE, name: 'RE-Prüfung'},
    {id: UserRefObjPermissionsEnum.OUTGOING_INVOICE_APPROVE_PAYMENT, name: 'Freigabe'},
  ];

  contractPermissionsList = [
    {id: UserRefObjPermissionsEnum.CONTRACT_PRE_ASCERTAINMENT, name: 'Vorerfassung'},
    {id: UserRefObjPermissionsEnum.CONTRACT_ASCERTAINMENT, name: 'Detailerfassung'},
    {id: UserRefObjPermissionsEnum.CONTRACT_VALIDATE, name: 'RE-Prüfung'},
    {id: UserRefObjPermissionsEnum.CONTRACT_APPROVE_PAYMENT, name: 'Freigabe'},
    {id: UserRefObjPermissionsEnum.CONTRACT_PAY, name: 'Zahlung'},
  ];

  permissionsList = [
    {id: UserPermissionsEnum.READ, name: 'Read'},
    {id: UserPermissionsEnum.WRITE, name: 'Write'},
    {id: UserPermissionsEnum.CREATE, name: 'Create'},
    {id: UserPermissionsEnum.DELETE, name: 'Delete'},
    // it's commented because we not allow to explicitly grant administrative rights to anyone except admin
    // {id: UserPermissionsEnum.ADMINISTRATION, name: 'Administrate'},
  ];

  constructor(
    private store: Store<UsersState>
  ) {

    this.isRightsLoading$ = this.store.select(getRightsIsLoading);
    const usersSubscription = this.store.select(getUsersAll)
      .subscribe(users => {
        this.users = users;
        if (users && users.length) {
          this.dispatchBatchUsersRightsLoad(this.users);
        }
      });
    const usersRightsSubscription = this.store.select(getUsersRights)
      .subscribe(usersRights => {
        if (usersRights && usersRights.length) {
          this.originalUsersRights = usersRights;
          this.populateFormattedUserRights(usersRights);
        }
      });
    this.subscription
      .add(usersSubscription)
      .add(usersRightsSubscription);
  }

  ngOnInit() {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  private clearFormattedUsersRights() {
    this.formattedUsersRights = {
      refObjectRights: {},
      paymentAccountRights: {}
    };
  }

  private resetPermissionType() {
    this.selectedPermissionsType = 'general';
  }

  onSave() {
    this.store.dispatch(UsersActions.BatchUsersRightsUpdate({
      rightsForUsers: this.originalUsersRights
    }));
    this.arePermissionsChanged = false;
  }

  getPermissionsArray(type: string = this.selectedPermissionsType): Array<{id: UserRefObjPermissionsEnum, name: string}> {
    switch (type) {
      case 'general': {
        return this.refObjectPermissionsList;
      }
      case 'incoming': {
        return this.incomingInvoicePermissionsList;
      }
      case 'outgoing': {
        return this.outgoingInvoicePermissionsList;
      }
      case 'contract': {
        return this.contractPermissionsList;
      }
    }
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

    if (type === 'refObjectRights' && this.selectedRefObjectId) {
      this.filterOriginalRefObjectRights(permissionId);
    } else if (type === 'paymentAccountRights' && this.selectedPaymentAccountId) {
      this.filterOriginalPaymentAccountRights(permissionId);
    }

    users.forEach(user => {
      const foundOriginalUserRights = this.originalUsersRights
        .find(originalUserRights => originalUserRights.userId === user.id);

      if (type === 'refObjectRights' && this.selectedRefObjectId) {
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
        if (!foundOriginalUserRights.paymentAccountRights) {
          foundOriginalUserRights.paymentAccountRights = [];
        }
        const foundPaymentAccountRight = foundOriginalUserRights.paymentAccountRights
          .find(({paymentAccountId, paymentAccountType}) =>
            paymentAccountId === this.selectedPaymentAccountId && paymentAccountType === this.selectedPaymentAccountType);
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
    this.showDropdowns = false;
    this.resetPermissionType();

    // this guard prevents tag dropdowns from opening on refobject changes
    setTimeout(() => this.showDropdowns = true, 500);

    if (refObject && refObject.id) {
      this.selectedPaymentAccountId = null;
      this.selectedRefObjectId = refObject.id;
    } else {
      this.selectedRefObjectId = null;
    }
  }

  onSelectPaymentAccount(paymentAccount) {
    this.arePermissionsChanged = false;
    if (paymentAccount && paymentAccount.id) {
      this.isPaymentAccRightsLoading = true;
      this.selectedPaymentAccountId = paymentAccount.id;
      this.selectedPaymentAccountType = paymentAccount.accountType;
      // to prevent bug with all tags popups raising
      setTimeout(() => this.isPaymentAccRightsLoading = false, 200);
    } else {
      this.selectedPaymentAccountId = null;
      this.selectedPaymentAccountType = null;
    }
  }

  private dispatchBatchUsersRightsLoad(users: User[]) {
    this.store.dispatch(UsersActions.BatchUsersRightsLoad({users}));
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
          .find(({paymentAccountId, paymentAccountType}) =>
            paymentAccountId === this.selectedPaymentAccountId && paymentAccountType === this.selectedPaymentAccountType);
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
