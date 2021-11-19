import { Injectable } from '@angular/core';
import { getMyUserRights } from '@app/core/store/my-user';
import { BehaviorSubject } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  RIGHTS_FOR_ASCERTAINMENT,
  RIGHTS_FOR_VALIDATE,
  RIGHTS_FOR_APPROVE_PAYMENT,
  RIGHTS_FOR_PAY,
  CATEGORIES_RIGHTS,
  INCOMING_INVOICE_RIGHTS_FOR_PAY,
  INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT,
  INCOMING_INVOICE_RIGHTS_FOR_VALIDATE,
  INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT,
  CONTRACT_RIGHTS_FOR_PAY,
  CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT,
  CONTRACT_RIGHTS_FOR_VALIDATE,
  CONTRACT_RIGHTS_FOR_ASCERTAINMENT,
} from '@app/constants';
import { Categories, UserRefObjPermissionsEnum } from '@app/core/models';

@Injectable({
  providedIn: 'root',
})
export class InfoUnitPermissionsService {
  permissions$ = new BehaviorSubject(null);

  categoryPermissions$ = new BehaviorSubject(null);

  category$ = new BehaviorSubject(null);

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
      this.store.select(getMyUserRights).subscribe((userRights) => {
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
      });
    } else {
      this.permissions$.next(null);
      this.categoryPermissions$.next(null);
    }
    this.category$.next(category);
  }

  checkAscertainmentRights(): boolean {
    return this.handleRightsCheck(
      RIGHTS_FOR_ASCERTAINMENT,
      INCOMING_INVOICE_RIGHTS_FOR_ASCERTAINMENT,
      CONTRACT_RIGHTS_FOR_ASCERTAINMENT,
    );
  }

  checkValidateRights(): boolean {
    return this.handleRightsCheck(
      RIGHTS_FOR_VALIDATE,
      INCOMING_INVOICE_RIGHTS_FOR_VALIDATE,
      CONTRACT_RIGHTS_FOR_VALIDATE,
    );
  }

  checkApprovePaymentsRights(): boolean {
    return this.handleRightsCheck(
      RIGHTS_FOR_APPROVE_PAYMENT,
      INCOMING_INVOICE_RIGHTS_FOR_APPROVE_PAYMENT,
      CONTRACT_RIGHTS_FOR_APPROVE_PAYMENT,
    );
  }

  checkPayRights(): boolean {
    return this.handleRightsCheck(RIGHTS_FOR_PAY, INCOMING_INVOICE_RIGHTS_FOR_PAY, CONTRACT_RIGHTS_FOR_PAY);
  }

  private handleRightsCheck(
    mainCheckArray: string[],
    incomingCheckArray: string[],
    contractCheckArray: string[],
  ) {
    if (!this.permissions?.length) {
      return false;
    }

    const mainCheckResults = this.checkPermissionsAgainstArray(mainCheckArray);

    if (this.categoryPermissions && this.categoryPermissions.length) {
      if (this.category === Categories.INCOMING_INVOICE) {
        return this.checkPermissionsAgainstArray(incomingCheckArray) && mainCheckResults;
      }
      if (this.category === Categories.DEBIT_CONTRACT || this.category === Categories.CREDIT_CONTRACT) {
        return this.checkPermissionsAgainstArray(contractCheckArray) && mainCheckResults;
      }
      return mainCheckResults;
    }
    return mainCheckResults;
  }

  // Checking general rights
  private checkPermissionsAgainstArray(checkedArray: string[]) {
    return this.permissions && this.permissions.some((permission) => checkedArray.includes(permission));
  }
}
