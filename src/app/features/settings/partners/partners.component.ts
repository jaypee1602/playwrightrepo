import {Component, OnInit} from '@angular/core';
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
import {Observable} from 'rxjs';
import {Partner, PartnerType} from '@app/core/models';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent implements OnInit {

  creditors$: Observable<Partner[]>;
  debtors$: Observable<Partner[]>;
  isLoading$: Observable<boolean>;
  isLoadingCreditors$: Observable<boolean>;
  isLoadingDebtors$: Observable<boolean>;
  partnerType = PartnerType;
  selectedPartner: Partner;
  selectedPartnerType: PartnerType = PartnerType.creditors;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.creditors$ = this.store.select(getCreditorsAll);
    this.debtors$ = this.store.select(getDebtorsAll);
    this.isLoadingCreditors$ = this.store.select(getCreditorsIsLoading);
    this.isLoadingDebtors$ = this.store.select(getDebtorsIsLoading);
  }

  ngOnInit() {
    this.store.dispatch(CreditorsActions.CreditorsLoad());
    this.store.dispatch(DebtorsActions.DebtorsLoad());
  }

  onSelectPartnerForEdit(partner) {
    this.selectedPartner = partner;
  }

  onUpsertPartner(partner) {
    if (this.selectedPartnerType === PartnerType.creditors) {
      this.store.dispatch(EntityActions.CreditorsActions.UpsertCreditor({partner}));
    } else {
      this.store.dispatch(EntityActions.DebtorsActions.UpsertDebtor({partner}));
    }
  }

  onDeletePartner(id) {
    this.confirmDialogService
      .open('Wollen Sie den Vertragspartner wirklich löschen?')
      .subscribe(result => {
        if (result) {
          if (this.selectedPartnerType === PartnerType.creditors) {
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

}
