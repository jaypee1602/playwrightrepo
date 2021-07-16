import { Component, EventEmitter, Input, Output, AfterContentChecked } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeWhile, filter } from 'rxjs/operators';
import { PartnerService } from '@app/core/services';
import { Partner, PartnerType } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html',
})
export class PartnersSelectContainer implements AfterContentChecked {
  partners: Partner[] = [];

  isLoading$: Observable<boolean>;

  selectedType: PartnerType;

  required = false;

  initialized = false;

  @Input() multiple = false;

  @Input() selectedId: string;

  @Input() isEmptyValue: boolean;

  @Input() requiresValidation: boolean;

  @Input() title: string;

  @Input() openChanges: Subject<string>;

  @Output() selectPartner = new EventEmitter<Partner>();

  @Input() disabled: boolean;

  @Input() set partnerType(type: PartnerType) {
    this.selectedType = type;
    this.partnerService
      .getPartnersObservableByType(type)
      .pipe(
        untilDestroyed(this),
        filter((val) => !!val),
        takeWhile(() => type === this.selectedType),
      )
      .subscribe((partners) => {
        this.partners = partners;
      });
  }

  validate() {
    if (this.requiresValidation) {
      this.required = true;
    }
  }

  reset() {
    this.required = false;
  }

  ngAfterContentChecked() {
    this.initialized = true;
  }

  constructor(private partnerService: PartnerService) {
    this.isLoading$ = this.partnerService.isLoading$;
  }
}
