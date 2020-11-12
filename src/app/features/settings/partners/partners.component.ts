import { PartnerService } from './../../../core/services/partner.service';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import { Partner } from '@app/core/models';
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
    private confirmDialogService: ConfirmDialogService,
    private partnerService: PartnerService
  ) {
    this.isLoadingPartners$ = this.partnerService.isLoading$;

    const debtorsSubscription = this.partnerService.debtors$
      .subscribe(debtors => this.debtors = debtors);
    const creditorsSubscription = this.partnerService.creditors$
      .subscribe(creditors => this.creditors = creditors);
    const partnersSubscription = this.partnerService.partners$
      .subscribe(partners => this.partners = partners);

    this.subscription
      .add(debtorsSubscription)
      .add(creditorsSubscription)
      .add(partnersSubscription);
  }

  ngOnInit() {
  }

  onSelectPartnerForEdit(partner) {
    this.selectedPartner = partner;
  }

  onUpsertPartner(partner: Partner) {
    this.partnerService.upsertPartner(partner);
  }

  onDeletePartner(partner) {
    const {id} = partner;
    this.confirmDialogService
      .open('Wollen Sie den Vertragspartner wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.partnerService.deletePartner(id);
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
