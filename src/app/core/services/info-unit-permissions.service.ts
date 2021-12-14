import { Injectable } from '@angular/core';
import { getMyUserRights } from '@app/core/store/my-user';
import { BehaviorSubject } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  RIGHTS_FOR_ASCERTAINMENT,
  RIGHTS_FOR_VALIDATE,
  RIGHTS_FOR_APPROVE_PAYMENT,
  CATEGORIES_RIGHTS,
  INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT,
  INCOMING_INVOICE_RIGHTS_FOR_VALIDATE,
  INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT,
  CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT,
  CONTRACT_RIGHTS_FOR_VALIDATE,
  CONTRACT_RIGHTS_FOR_ASCERTAINMENT,
} from '@app/constants';
import { Categories, UserRefObjPermissionsEnum, UserRights, UserRole } from '@app/core/models';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitPermissionsService {
  permissions$ = new BehaviorSubject(null);

  categoryPermissions$ = new BehaviorSubject(null);

  category$ = new BehaviorSubject(null);

  isMyUserAdmin = false;

  constructor(private store: Store<State>) {}

  get permissions(): string[] {
    return this.permissions$.getValue();
  }

  get categoryPermissions(): string[] {
    return this.categoryPermissions$.getValue();
  }

  get category(): string {
    return this.category$.getValue();
  }

  setUserPermissions(refObjectId: number, category: string): void {
    if (refObjectId) {
      this.store.select(getMyUserRights).subscribe((userRights: UserRights) => {
        if (userRights) {
          const refObjectRight = userRights.refObjectRights.find(
            (rights) => rights.refObjectId === refObjectId,
          );
          if (refObjectRight && refObjectRight.permissions) {
            this.permissions$.next(refObjectRight.permissions);
            this.categoryPermissions$.next(
              refObjectRight.permissions.filter((permission: UserRefObjPermissionsEnum) =>
                CATEGORIES_RIGHTS.includes(permission),
              ),
            );
          } else {
            this.permissions$.next(null);
            this.categoryPermissions$.next(null);
          }
        }
        this.setUserRole(userRights);
      });
    } else {
      this.permissions$.next(null);
      this.categoryPermissions$.next(null);
    }
    this.category$.next(category);
  }

  hasAscertainmentRights(): boolean {
    return this.handleRights(
      RIGHTS_FOR_ASCERTAINMENT,
      INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT,
      CONTRACT_RIGHTS_FOR_ASCERTAINMENT,
    );
  }

  hasValidateRights(): boolean {
    return this.handleRights(
      RIGHTS_FOR_VALIDATE,
      INCOMING_INVOICE_RIGHTS_FOR_VALIDATE,
      CONTRACT_RIGHTS_FOR_VALIDATE,
    );
  }

  hasApprovePaymentsRights(): boolean {
    return this.handleRights(
      RIGHTS_FOR_APPROVE_PAYMENT,
      INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT,
      CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT,
    );
  }

  private handleRights(
    mainPermissionsArray: string[],
    incomingPermissionsArray: string[],
    contractPermissionsArray: string[],
  ): boolean {
    if (this.isMyUserAdmin) {
      return true;
    }
    if (!this.permissions?.length) {
      return false;
    }

    const hasMainPermissions = this.hasPermissions(mainPermissionsArray);

    if (this.categoryPermissions && this.categoryPermissions.length) {
      if (this.category === Categories.INCOMING_INVOICE) {
        return this.hasPermissions(incomingPermissionsArray) && hasMainPermissions;
      }
      if (this.category === Categories.DEBIT_CONTRACT || this.category === Categories.CREDIT_CONTRACT) {
        return this.hasPermissions(contractPermissionsArray) && hasMainPermissions;
      }
      return hasMainPermissions;
    }
    return hasMainPermissions;
  }

  private hasPermissions(permissionsArray: string[]): boolean {
    return this.permissions && this.permissions.some((permission) => permissionsArray.includes(permission));
  }

  private setUserRole(userRights: UserRights): void {
    this.isMyUserAdmin = !!userRights?.roles?.includes(UserRole.ADMIN);
  }
}
