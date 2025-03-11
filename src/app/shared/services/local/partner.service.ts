import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Store } from '@ngrx/store';
import { UtilsService } from '@app/shared/services/local/utils.service';
import {
  getPartnersAll,
  getPartnersIsLoading,
  getCreditorsAll,
  getDebtorsAll,
  PartnersActions,
} from '@app/store/entities/partners';
import { catchError, map } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { Action } from '@ngrx/store/src/models';
import { PartnersApiService, GeneralApiService } from '@app/shared/services/api';
import { Partner, PartnerType, State } from '../../models';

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

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
    private apiService: GeneralApiService,
    private partnersApiService: PartnersApiService,
  ) {
    this.isLoading$ = this.store.select(getPartnersIsLoading);
    this.store.select(getPartnersIsLoading).subscribe((isLoading) => {
      this.isLoading = isLoading;
    });

    this.store.select(getCreditorsAll).subscribe((creditors) => this.creditors$.next(creditors));
    this.store.select(getDebtorsAll).subscribe((debtors) => this.debtors$.next(debtors));
    this.store.select(getPartnersAll).subscribe((partners) => {
      this.partners$.next(partners);
      this.partners = partners;
    });

    // shoud be deleted form constructor
    this.store.dispatch(PartnersActions.PartnersLoad());
  }

  public loadPartners(): void {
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

  getPartnerByID(id: number | string): Partner {
    return this.partners.find((partner) => partner.id === Number(id));
  }

  upsertPartner(partner: Partial<Partner>): void {
    this.store.dispatch(PartnersActions.UpsertPartner({ partner }));
  }

  deletePartner(id: number): void {
    this.store.dispatch(PartnersActions.DeletePartner({ id }));
  }

  updatePartnerStore(partner: Partner) {
    this.store.dispatch(PartnersActions.UpsertPartnerSuccess({ partner }));
  }

  createPartnerOnInfoUnitSaving(
    partner: Partial<Partner>,
    type: PartnerType.creditor | PartnerType.debtor,
  ): Promise<
    Partner | ({ error: HttpErrorResponse } & Action<'[Partners API] Create/Update Partner Failed'>)
  > {
    return this.partnersApiService
      .createPartner({ ...partner, type })
      .pipe(
        map((createdPartner) => {
          this.store.dispatch(PartnersActions.UpsertPartnerSuccess({ partner: createdPartner }));
          return createdPartner;
        }),
        catchError((error) => of(PartnersActions.UpsertPartnerFail({ error }))),
      )
      .toPromise();
  }

  updatePartnerOnInfoUnitSaving(
    partner: Partial<Partner>,
  ): Promise<
    Partner | ({ error: HttpErrorResponse } & Action<'[Partners API] Create/Update Partner Failed'>)
  > {
    return this.partnersApiService
      .updatePartner(partner)
      .pipe(
        map((updatedPartner) => {
          this.store.dispatch(PartnersActions.UpsertPartnerSuccess({ partner: updatedPartner }));
          return updatedPartner;
        }),
        catchError((error) => of(PartnersActions.UpsertPartnerFail({ error }))),
      )
      .toPromise();
  }

  getPreferredIban(id: number) {
    return this.partners
      .find((partner) => +partner.id === +id)
      ?.bankConnections.find((bankConnection) => bankConnection.preferred)?.iban;
  }
}
