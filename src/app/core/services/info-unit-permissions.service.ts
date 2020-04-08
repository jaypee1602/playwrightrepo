import {Injectable} from '@angular/core';
import {getUserRights} from '@app/core/store/user';
import {BehaviorSubject} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {
  RIGHTS_FOR_PRE_ASCERTAINMENT,
  RIGHTS_FOR_ASCERTAINMENT,
  RIGHTS_FOR_VALIDATE,
  RIGHTS_FOR_APPROVE_PAYMENT,
  RIGHTS_FOR_PAY
} from '@app/constants';


const userInfoUnitRights = {
  INFO_UNIT_PRE_ASCERTAINMENT : 1,
  INFO_UNIT_ASCERTAINMENT: 2,
  INFO_UNIT_VALIDATE: 3,
  INFO_UNIT_APPROVE_PAYMENT: 4,
  INFO_UNIT_PAY: 5,
};

@Injectable({
  providedIn: 'root'
})
export class InfoUnitPermissionsService {

  permissions$ = new BehaviorSubject(null);
  lowestPermission$ = new BehaviorSubject(null);

  constructor(
    private store: Store<State>
  ) { }


  get permissions() {
    return this.permissions$.getValue();
  }

  get lowestPermission() {
    return this.lowestPermission$.getValue();
  }

  setUserPermissions(refObjectId) {
    if (refObjectId) {
      this.store.select(getUserRights).subscribe(userRights => {
        if (userRights) {
          const refObjectRight = userRights.refObjectRights.find(rights => rights.refObjectId === refObjectId);
          if (refObjectRight && refObjectRight.permissions) {
            this.permissions$.next(refObjectRight.permissions);
          } else {
            this.permissions$.next(null);
          }
        }
      });
    } else {
      this.permissions$.next(null);
    }
  }

  checkPreAscertainmentRights() {
    return this.permissions && this.permissions.some(permission => RIGHTS_FOR_PRE_ASCERTAINMENT.includes(permission));
  }

  checkAscertainmentRights() {
    return this.permissions && this.permissions.some(permission => RIGHTS_FOR_ASCERTAINMENT.includes(permission));
  }

  checkValidateRights() {
    return this.permissions && this.permissions.some(permission => RIGHTS_FOR_VALIDATE.includes(permission));
  }

  checkApprovePaymentsRights() {
    return this.permissions && this.permissions.some(permission => RIGHTS_FOR_APPROVE_PAYMENT.includes(permission));
  }

  checkPayRights() {
    return this.permissions && this.permissions.some(permission => RIGHTS_FOR_PAY.includes(permission));
  }

  setLowestUserPermissions(infoUnits) {

    if (infoUnits.some(item => !item.refObjectId) || !infoUnits.length) {
      this.lowestPermission$.next(null);
      return;
    }

    const refObjectIds = [...new Set(infoUnits.filter(item => item.refObjectId).map(item => item.refObjectId))];

    // Searching for the lowest permissions per the highest refObject permissions
    this.store.select(getUserRights).subscribe(userRights => {
      if (userRights) {
        const filteredRefObjectsRights = userRights.refObjectRights.filter(item => refObjectIds.includes(item.refObjectId));
        const highestPermissionsNumbers = filteredRefObjectsRights.map(item => {
          const permissionNumber = item.permissions
            .filter(permission => RIGHTS_FOR_PRE_ASCERTAINMENT.includes(permission))
            .map(permission => userInfoUnitRights[permission]);
          return Math.max(...permissionNumber);
        });
        const lowestPermissionNumber = Math.min(...highestPermissionsNumbers);
        const lowestPermission = Object.keys(userInfoUnitRights).find(key => userInfoUnitRights[key] === lowestPermissionNumber);
        this.lowestPermission$.next(lowestPermission);
      }
    });
  }

  checkMultiplePreAscertainmentRights() {
    return this.lowestPermission && RIGHTS_FOR_PRE_ASCERTAINMENT.includes(this.lowestPermission);
  }

  checkMultipleAscertainmentRights() {
    return this.lowestPermission && RIGHTS_FOR_ASCERTAINMENT.includes(this.lowestPermission);
  }

  checkMultipleValidateRights() {
    return this.lowestPermission && RIGHTS_FOR_VALIDATE.includes(this.lowestPermission);
  }

  checkMultipleApprovePaymentsRights() {
    return this.lowestPermission && RIGHTS_FOR_APPROVE_PAYMENT.includes(this.lowestPermission);
  }

  checkMultiplePayRights() {
    return this.lowestPermission && RIGHTS_FOR_PAY.includes(this.lowestPermission);
  }

}
