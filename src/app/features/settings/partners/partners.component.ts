import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {CreditorsActions} from '@app/core/entities/creditors';
import {DebtorsActions} from '@app/core/entities/debtors';
import {
  getCreditorsAll,
  getCreditorsIsLoading,
  getDebtorsAll,
  getDebtorsIsLoading
} from '@app/core/entities';
import {EntityActions} from '@app/core/entities';
import {combineLatest, Observable, Subscription} from 'rxjs';
import {Partner, PartnerType, PartnerObj} from '@app/core/models';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent implements OnInit, OnDestroy {

  partners: Partner[];
  creditors: Partial<Partner>[];
  debtors: Partner[];
  isLoading$: Observable<boolean>;
  isLoadingCreditors$: Observable<boolean>;
  isLoadingDebtors$: Observable<boolean>;
  partnerType = PartnerType;
  selectedPartner: Partner;
  isCreditor: boolean;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.isLoadingCreditors$ = this.store.select(getCreditorsIsLoading);
    this.isLoadingDebtors$ = this.store.select(getDebtorsIsLoading);

    const partnersSubscription  = combineLatest([this.store.select(getCreditorsAll), this.store.select(getDebtorsAll)])
      .subscribe(([creditors, debtors]) => {
        creditors.forEach((item: any) => item.isCreditor = true);
        this.creditors = creditors;
        this.debtors = debtors;
        this.partners = [...creditors, ...debtors];
      });
    this.subscription.add(partnersSubscription);
  }

  ngOnInit() {
    this.store.dispatch(CreditorsActions.CreditorsLoad());
    this.store.dispatch(DebtorsActions.DebtorsLoad());
  }

  onSelectPartnerForEdit(partner) {
    this.selectedPartner = partner;
    this.isCreditor = partner && partner.isCreditor;
  }

  onUpsertPartner(partnerObj: PartnerObj) {
    const {partner, partnerType} = partnerObj;
    if (partnerType === PartnerType.creditors) {
      this.store.dispatch(EntityActions.CreditorsActions.UpsertCreditor({partner}));
    } else {
      this.store.dispatch(EntityActions.DebtorsActions.UpsertDebtor({partner}));
    }
  }

  onDeletePartner(partner) {
    const {id} = partner;
    this.confirmDialogService
      .open('Wollen Sie den Vertragspartner wirklich löschen?')
      .subscribe(result => {
        if (result) {
          if (partner.isCreditor) {
            this.store.dispatch(EntityActions.CreditorsActions.DeleteCreditor({id}));
          } else {
            this.store.dispatch(EntityActions.DebtorsActions.DeleteDebtor({id}));
          }
          this.checkDeletedPartner(id);
        }
      });
  }

  checkDeletedPartner(partnerId) {
    if (this.selectedPartner && this.selectedPartner.id === partnerId) {
      this.selectedPartner = null;
    }
  }

  onResetForm() {
    this.selectedPartner = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
