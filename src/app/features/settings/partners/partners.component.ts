import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {EntityActions} from '@app/core/entities';
import {Observable} from 'rxjs';
import {Partner} from '@app/core/models';
import {ConfirmDialogService} from '@app/core/services';

@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent implements OnInit {

  partners$: Observable<Partner[]>;
  isLoading$: Observable<boolean>;
  partnerName: string;
  selectedPartner: Partner;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.store.dispatch(PartnersActions.PartnersLoad());
    this.partners$ = this.store.select(getPartnersAll);
    this.isLoading$ = this.store.select(getPartnersIsLoading);
  }

  ngOnInit() {
  }

  onSelectPartnerForEdit(partner) {
    this.selectedPartner = partner;
    this.partnerName = partner.name;
  }

  onUpsertPartner(partner) {
    this.store.dispatch(EntityActions.PartnersActions.UpsertPartner({partner}));
  }

  onDeletePartner(id) {
    this.confirmDialogService
      .open('Wollen Sie den Vertragspartner wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(EntityActions.PartnersActions.DeletePartner({id}));
          this.checkDeletedPartner(id);
        }
      });
  }

  checkDeletedPartner(partnerId) {
    if (this.selectedPartner && this.selectedPartner.id === partnerId) {
      this.selectedPartner = null;
      this.partnerName = null;
    }
  }

  onResetForm() {
    this.partnerName = null;
  }

}
