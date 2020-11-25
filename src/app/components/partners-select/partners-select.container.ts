import { PartnerService } from './../../core/services/partner.service';
import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Observable, Subject, Subscription} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Partner, PartnerType} from '@app/core/models';
import { takeWhile, filter, take } from 'rxjs/operators';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit, OnDestroy {

  partners: Partner[] = [];
  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;
  selectedType: PartnerType;

  private subscription: Subscription = new Subscription();

  @Input() selectedId: string;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() openChanges: Subject<any>;

  @Output() onSelect = new EventEmitter<Partner>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set partnerType(type: PartnerType) {
    this.selectedType = type;
    const partnersSubscription = this.partnerService.getPartnersObservableByType(type)
    .pipe(
      filter(val => !!val),
      takeWhile(() => type === this.selectedType),
      take(1)
    )
    .subscribe(partners => {
      this.partners = partners;
    });
    this.subscription.add(partnersSubscription);
  }

  constructor(
    private fb: FormBuilder,
    private partnerService: PartnerService
  ) {
    this._formGroup = this.fb.group({
      partnerId: ['']
    });
    this.isLoading$ = this.partnerService.isLoading$;
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
