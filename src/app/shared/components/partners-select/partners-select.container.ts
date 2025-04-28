import { Component, EventEmitter, Input, Output, AfterContentChecked } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeWhile, filter } from 'rxjs/operators';
import { PartnerService } from '@app/shared/services/local';
import { Partner, PartnerType } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatFormFieldAppearance } from '@angular/material/form-field';

@UntilDestroy()
@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html',
})
export class PartnersSelectContainerComponent implements AfterContentChecked {
  partners$: Observable<Partner[]>;

  isLoading$: Observable<boolean>;

  selectedType: PartnerType;

  required = false;

  initialized = false;

  @Input() multiple = false;

  @Input() selectedId: number | number[];

  @Input() isEmptyValue: boolean;

  @Input() addNew = false;

  @Input() requiresValidation: boolean;

  @Input() title: string;

  @Input() openChanges: Subject<string>;

  @Input() appearance: MatFormFieldAppearance;

  @Input() disabled: boolean;

  @Input() set partnerType(type: PartnerType) {
    this.selectedType = type;
    this.partners$ = this.partnerService.getPartnersObservableByType(type).pipe(
      untilDestroyed(this),
      filter((val) => !!val),
      takeWhile(() => type === this.selectedType),
    );
  }

  @Output() selectPartner = new EventEmitter<Partner>();

  @Output() addNewPartner = new EventEmitter();

  @Output() selectPartnerObj = new EventEmitter<Partner>();

  @Output() changePartnerContainer = new EventEmitter<boolean>();

  validate(): void {
    if (this.requiresValidation) {
      this.required = true;
    }
  }

  reset(): void {
    this.required = false;
  }

  ngAfterContentChecked(): void {
    this.initialized = true;
  }

  constructor(private partnerService: PartnerService) {
    this.isLoading$ = this.partnerService.isLoading$;
  }
}
