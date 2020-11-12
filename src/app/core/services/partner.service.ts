import { Partner, PartnerType } from './../models/partner.model';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService } from '@app/core/services/utils.service';
import {getPartnersAll, getPartnersIsLoading, getCreditorsAll, getDebtorsAll} from '@app/core/entities';
import {PartnersActions} from '@app/core/entities/partners';

@Injectable({
  providedIn: 'root'
})
export class PartnerService {

  isLoading: boolean = null;
  isLoading$: Observable<boolean> = null;

  partners: Partner[] = [];
  partners$: BehaviorSubject<Partner[]> = new BehaviorSubject(null);
  debtors$: BehaviorSubject<Partner[]> = new BehaviorSubject(null);
  creditors$: BehaviorSubject<Partner[]> = new BehaviorSubject(null);


  constructor(
    private utilsService: UtilsService,
    private store: Store<State>
  ) {
    this.isLoading$ = this.store.select(getPartnersIsLoading);
    this.store.select(getPartnersIsLoading)
      .subscribe(isLoading => this.isLoading = isLoading);

    this.store.select(getCreditorsAll)
      .pipe(filter(partners => !!partners.length))
      .subscribe(creditors => {
        this.creditors$.next(creditors);
      });

    this.store.select(getDebtorsAll)
      .pipe(filter(partners => !!partners.length))
      .subscribe(debtors => {
        this.debtors$.next(debtors);
      });

    this.store.select(getPartnersAll)
      .pipe(filter(partners => !!partners.length))
      .subscribe(partners => {
        this.partners$.next(partners);
        this.partners = partners;
      });

    this.store.dispatch(PartnersActions.PartnersLoad());
  }

  getPartnersObservableByType(type: PartnerType): Observable<Partner[]> {
    if (type === PartnerType.creditor) {
      return this.creditors$;
    } else if (type === PartnerType.debtor) {
      return this.debtors$;
    } else if (type === PartnerType.partner) {
      return this.partners$;
    }
    throw TypeError('Wrong partner type');
  }

  getPartnerName(id: number): string {
    return this.utilsService.getPartnerName(id, this.partners);
  }

  getPartnerByID(id: number): Partner {
    return this.partners.find(partner => partner.id === id);
  }

  upsertPartner(partner: Partner) {
    this.store.dispatch(PartnersActions.UpsertPartner({ partner }));
  }

  deletePartner(id: number) {
    this.store.dispatch(PartnersActions.DeletePartner({ id }));
  }

}
