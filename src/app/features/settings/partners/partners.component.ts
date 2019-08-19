import {Component, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '@app/features/settings/partners/partners.actions';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {EntityActions} from '@app/core/entities';
import {Observable} from 'rxjs';
import {Partner} from '@app/core/models';
import {UpsertPartnerComponent} from './upsert-partner/upsert-partner.component';

@Component({
  selector: 'do-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.scss']
})
export class PartnersComponent implements OnInit {

  partners$: Observable<Partner[]>;
  isLoading$: Observable<boolean>;
  partnerName: string;

  @ViewChild(UpsertPartnerComponent, {static: false})
  private upsertPartnerComponent: UpsertPartnerComponent;

  constructor(private store: Store<State>) {
    this.store.dispatch(PartnersActions.PartnersLoad());
    this.partners$ = this.store.select(getPartnersAll);
    this.isLoading$ = this.store.select(getPartnersIsLoading);
  }

  ngOnInit() {
  }

  onSelectPartnerForEdit(partner) {
    this.partnerName = partner.name;
    this.upsertPartnerComponent.formGroup.reset();
    this.upsertPartnerComponent.formGroup.patchValue(partner);
  }

  onUpsertPartner(partner) {
    this.store.dispatch(EntityActions.PartnersActions.UpsertPartner({partner}));
  }

  onDeletePartner(partnerId) {
    this.store.dispatch(actions.DeletePartner({partnerId}));
  }

  onResetForm() {
    this.partnerName = null;
  }

}
