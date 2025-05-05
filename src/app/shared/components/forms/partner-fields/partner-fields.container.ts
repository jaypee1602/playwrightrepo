import { FormArray, FormGroup } from '@angular/forms';
import { FormService } from '@app/shared/services/local';
import { Partner, State } from '@app/shared/models';
import { Component, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { combineLatest } from 'rxjs';
import { Store } from '@ngrx/store';
import { getPartnersNameExists } from '@app/store/entities/partners';
import { startWith, switchMap } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FormChangeDetectorBase } from '@app/shared/abstracts/form-change-detection-base.abstract';

@UntilDestroy()
@Component({
  selector: 'do-partner-fields-container',
  templateUrl: './partner-fields.container.html',
})
export class PartnerFieldsContainerComponent extends FormChangeDetectorBase<Partner> implements OnDestroy {
  isNameExist = false;
  isNewPartner = true;

  @Input() set partner(partner: Partner) {
    // calling the base class entry point method
    setTimeout(() => {
      this.setInitialValue(partner);
    });
    this.isNewPartner = partner?.id === null || partner?.id === undefined;
  }

  @Input() set prefillPartner(partner: Partner) {
    if (this.partner?.name === null || this.partner.name === undefined) {
      this.setInitialValue(partner);
    }
  }

  @Input() set disabled(isDisabled: boolean) {
    if (isDisabled) {
      this.formGroup.disable();
      this.isChanged = false;
    } else {
      this.formGroup.enable();
      this.setInitialValue(this.initialValue);
    }
  }

  @Input() showDefaultAccount = false;

  @Input() onlyIban: boolean;

  @Output() isNameExistChange = new EventEmitter<boolean>();

  @Output() changes = new EventEmitter<Partner>();

  constructor(
    private store: Store<State>,
    public formService: FormService,
  ) {
    super(formService);
    this.checkNameExistOnTyping();
  }

  protected afterChanges(value: Partner): void {
    this.changes.emit(value);
  }

  protected mapFormValue(): Partner {
    return this.formService.getPartnerBankConnections(this.formGroup);
  }

  // abstract methods of the base class //
  createInitialForm(): FormGroup {
    return this.formService.getBlankPartnerForm();
  }

  setFormValue(partner: Partner): void {
    this.formGroup.patchValue(partner);
    this.formService.setPartnerBankConnections(partner, this.formGroup);
    this.storeFormHash();
  }
  // --------------------------------- //

  get formBankConnections(): FormArray {
    return this.formGroup.get('bankConnections') as FormArray;
  }

  reset(): void {
    super.reset();
    this.formService.clearFormArray(this.formBankConnections);
  }

  private checkNameExistOnTyping() {
    combineLatest([
      this.formGroup.get('company').valueChanges,
      this.formGroup.get('id').valueChanges.pipe(startWith(this.formGroup.get('id').value as number)),
    ])
      .pipe(
        untilDestroyed(this),
        switchMap(([name, id]) => this.store.select(getPartnersNameExists({ name, id }))),
      )
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
        this.isNameExistChange.emit(isNameExist);
      });
  }

  ngOnDestroy(): void {
    this.destroy();
  }
}
