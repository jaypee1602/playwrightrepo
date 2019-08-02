import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {PartnersActions} from '@app/core/entities/partners';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {Observable} from 'rxjs';

@Component({
  selector: 'do-partner-form',
  templateUrl: './partner-form.component.html',
  styleUrls: ['./partner-form.component.scss']
})
export class PartnerFormComponent implements OnInit {
  partner: any;
  panelOpenState = false;

  @Input()
  public formGroup: FormGroup;

  partners = [];
  isLoading$: Observable<boolean>;

  constructor(private store: Store<State>) {
    this.store.dispatch(PartnersActions.PartnersLoad());

    this.store.select(getPartnersAll).subscribe(party => {
      this.partners = party;
    });

    this.isLoading$ = this.store.select(getPartnersIsLoading);
  }

  ngOnInit() {
  }

  selectPartner(partner) {
    this.panelOpenState = false;
    if (partner === '') {
      this.partner = null;
      this.formGroup.controls.id.patchValue(null);
    }
    this.formGroup.patchValue(partner);
  }

  editPartner() {
    this.panelOpenState = !this.panelOpenState;
  }

  addPartner() {
    this.panelOpenState = true;
    this.formGroup.reset();
    this.partner = null;
  }
}
