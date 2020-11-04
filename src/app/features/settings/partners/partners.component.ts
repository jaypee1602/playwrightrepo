import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {Observable, Subscription} from 'rxjs';
import {Partner, PartnerType} from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';


@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent implements OnInit, OnDestroy {

  partners: Partner[] = [];
  creditors: Partner[] = [];
  debtors: Partner[] = [];
  isLoadingPartners$: Observable<boolean>;
  selectedPartner: Partner;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.isLoadingPartners$ = this.store.select(getPartnersIsLoading);

    const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => {
      this.partners = partners;
      if (this.partners.length) {
        this.creditors = [];
        this.debtors = [];
        this.partners.forEach(partner => {
          if (partner.type === PartnerType.creditor) {
            this.creditors.push(partner);
          } else {
            this.debtors.push(partner);
          }
        });
      }

    });
    this.subscription.add(partnersSubscription);
  }

  ngOnInit() {
    this.store.dispatch(PartnersActions.PartnersLoad());
  }

  onSelectPartnerForEdit(partner) {
    this.selectedPartner = partner;
  }

  onUpsertPartner(partner: Partner) {
    this.store.dispatch(PartnersActions.UpsertPartner({partner}));
  }

  onDeletePartner(partner) {
    const {id} = partner;
    this.confirmDialogService
      .open('Wollen Sie den Vertragspartner wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(PartnersActions.DeletePartner({id}));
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
