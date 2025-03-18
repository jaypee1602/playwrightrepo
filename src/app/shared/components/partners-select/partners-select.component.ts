import { ErrorStateMatcher } from '@angular/material/core';
import { Component, EventEmitter, Input, Output, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { Subject } from 'rxjs';
import { Partner } from '@app/shared/models';
import { FilterSelectNames } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatSelect } from '@angular/material/select';
import { MatFormFieldAppearance } from '@angular/material/form-field';

@UntilDestroy()
@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartnersSelectComponent {
  _selectedId: number | number[];

  errorMatcher: ErrorStateMatcher = null;

  _partners: Partner[] = [];

  readonly filterSelectNames = FilterSelectNames;

  @Input() appearance: MatFormFieldAppearance;

  @Input() set partners(partners: Partner[]) {
    this._partners = partners;
    if (partners) {
      this._partners.sort((a, b) => a.company.localeCompare(b.company));
    }
  }

  @Input() set selectedId(selectedId: number | number[]) {
    this._selectedId = null;

    if (selectedId) {
      this._selectedId = selectedId;
      this.select?.updateErrorState();
      const selectedPartner = this._partners.find((partner) => partner.id === selectedId);
      this.selectPartnerObj.emit(selectedPartner);
    }
  }

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.partner) {
          this.select.open();
        }
      });
    }
  }

  @Input() isLoading: boolean;

  @Input() initialized: boolean;

  @Input() isEmptyValue: boolean;

  @Input() addNew: boolean;

  @Input() multiple: boolean;

  @Input() title: string;

  @Input() disabled: boolean;

  private _required: boolean;

  @Input()
  get required(): boolean {
    return this._required;
  }

  set required(value: boolean) {
    this._required = value;
    this.select?.updateErrorState();
  }

  @Output() selectPartner = new EventEmitter<Partner | Partner[]>();

  @Output() addNewPartner = new EventEmitter();

  @Output() selectPartnerObj = new EventEmitter<Partner | Partner[]>();

  @Output() partnerChange = new EventEmitter<boolean>();

  @ViewChild('select') select: MatSelect;

  protected getErrorMatcher(): { isErrorState: () => boolean } {
    return {
      isErrorState: (): boolean => this.required && !this._selectedId,
    };
  }

  constructor() {
    this.errorMatcher = this.getErrorMatcher();
  }

  // @Debounce(5)
  onSelectPartner(partnerId: number | number[]): void {
    const selectedPartner = this.getSelectedPartner(partnerId);
    this.selectPartnerObj.emit(selectedPartner);
  }

  getSelectedPartner(partnerId: number | number[]): Partner[] | Partner {
    if (this.multiple && Array.isArray(partnerId)) {
      return this._partners.filter((item) => partnerId.includes(item.id));
    }
    return this._partners.find((partner) => partner.id === partnerId);
  }

  onChange() {
    this.partnerChange.emit(true);
  }
}
