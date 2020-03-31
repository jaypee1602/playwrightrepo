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

    if (infoUnits.some(item => !item.refObjectId)) {
      this.lowestPermission$.next(null);
      return;
    }

    const refObjectIds = infoUnits.filter(item => item.refObjectId).map(item => item.refObjectId);
    if (refObjectIds.length) {
      this.store.select(getUserRights).subscribe(userRights => {
        if (userRights) {
          const filteredRefObjectRights = userRights.refObjectRights.filter(item => refObjectIds.includes(item.refObjectId));
          const permissions = filteredRefObjectRights.reduce((acc, val) => acc.concat(val.permissions), []);
          if (permissions.length) {
            for (const right of RIGHTS_FOR_PRE_ASCERTAINMENT) {
              if (permissions.includes(right)) {
                this.lowestPermission$.next(right);
                break;
              }
            }
          }
        }
      });
    } else {
      this.lowestPermission$.next(null);
    }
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
