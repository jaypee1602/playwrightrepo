import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService } from '@app/core/services/utils.service';
import {
  getPartnersAll,
  getPartnersIsLoading,
  getCreditorsAll,
  getDebtorsAll,
} from '@app/core/entities';
import { PartnersActions } from '@app/core/entities/partners';
import { Partner, PartnerType } from '../models';

@Injectable({
  providedIn: 'root',
})
export class PartnerService {
  isLoading: boolean = null;

  isLoading$: Observable<boolean> = null;

  partners: Partner[] = [];

  partners$: BehaviorSubject<Partner[]> = new BehaviorSubject([]);

  debtors$: BehaviorSubject<Partner[]> = new BehaviorSubject([]);

  creditors$: BehaviorSubject<Partner[]> = new BehaviorSubject([]);

  constructor(private utilsService: UtilsService, private store: Store<State>) {
    this.isLoading$ = this.store.select(getPartnersIsLoading);
    this.store
      .select(getPartnersIsLoading)
      .subscribe((isLoading) => (this.isLoading = isLoading));

    this.store
      .select(getCreditorsAll)
      .subscribe((creditors) => this.creditors$.next(creditors));
    this.store
      .select(getDebtorsAll)
      .subscribe((debtors) => this.debtors$.next(debtors));
    this.store.select(getPartnersAll).subscribe((partners) => {
      this.partners$.next(partners);
      this.partners = partners;
    });

    this.store.dispatch(PartnersActions.PartnersLoad());
  }

  getPartnersObservableByType(type: PartnerType): Observable<Partner[]> {
    if (type === PartnerType.creditor) {
      return this.creditors$;
    }
    if (type === PartnerType.debtor) {
      return this.debtors$;
    }
    if (type === PartnerType.partner) {
      return this.partners$;
    }
    throw TypeError('Wrong partner type');
  }

  getPartnerName(id: number): string {
    return this.utilsService.getPartnerName(id, this.partners);
  }

  getPartnerByID(id: number): Partner {
    return this.partners.find((partner) => partner.id === id);
  }

  upsertPartner(partner: Partner) {
    this.store.dispatch(PartnersActions.UpsertPartner({ partner }));
  }

  deletePartner(id: number) {
    this.store.dispatch(PartnersActions.DeletePartner({ id }));
  }
}
