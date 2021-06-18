import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { takeWhile, filter } from 'rxjs/operators';
import { PartnerService } from '@app/core/services';
import { Partner, PartnerType } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html',
})
export class PartnersSelectContainer {
  partners: Partner[] = [];

  isLoading$: Observable<boolean>;

  _formGroup: FormGroup;

  selectedType: PartnerType;

  @Input() selectedId: string;

  @Input() isEmptyValue: boolean;

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() openChanges: Subject<any>;

  @Output() selectPartner = new EventEmitter<Partner>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set disabled(isDisabled: boolean) {
    if (isDisabled) {
      this._formGroup.disable();
    } else {
      this._formGroup.enable();
    }
  }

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

  constructor(private fb: FormBuilder, private partnerService: PartnerService) {
    this._formGroup = this.fb.group({
      partnerId: [''],
    });
    this.isLoading$ = this.partnerService.isLoading$;
  }
}
