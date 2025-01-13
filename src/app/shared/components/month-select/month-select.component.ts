import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup } from '@angular/forms';

export const YEARS_LIST = [
  { value: `${new Date().getFullYear() + 3}` },
  { value: `${new Date().getFullYear() + 2}` },
  { value: `${new Date().getFullYear() + 1}` },
  { value: `${new Date().getFullYear()}` },
  { value: `${new Date().getFullYear() - 1}` },
  { value: `${new Date().getFullYear() - 2}` },
  { value: `${new Date().getFullYear() - 3}` },
];

@UntilDestroy()
@Component({
  selector: 'do-month-select',
  templateUrl: './month-select.component.html',
})
export class MonthSelectComponent {
  yearsList = YEARS_LIST;

  monthsList = [
    { name: this.translateService.instant('months.1'), value: '01' },
    { name: this.translateService.instant('months.2'), value: '02' },
    { name: this.translateService.instant('months.3'), value: '03' },
    { name: this.translateService.instant('months.4'), value: '04' },
    { name: this.translateService.instant('months.5'), value: '05' },
    { name: this.translateService.instant('months.6'), value: '06' },
    { name: this.translateService.instant('months.7'), value: '07' },
    { name: this.translateService.instant('months.8'), value: '08' },
    { name: this.translateService.instant('months.9'), value: '09' },
    { name: this.translateService.instant('months.10'), value: '10' },
    { name: this.translateService.instant('months.11'), value: '11' },
    { name: this.translateService.instant('months.12'), value: '12' },
  ];

  private _formGroup: FormGroup;

  @Input()
  public get formGroup(): FormGroup {
    return this._formGroup;
  }

  public set formGroup(value: FormGroup) {
    this._formGroup = value;
    if (value) {
      this._formGroup.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
        this.emitChanges();
      });
    }
  }

  @Input() label: string;

  @Input() monthLabel = '';

  @Input() isEmptyValue: boolean;

  @Input() disabled: boolean;

  @Input() public monthPrefillValue?: string;

  @Input() public yearPrefillValue?: string;

  @Output() dateChange = new EventEmitter<{ year: string; month: string }>();

  constructor(private translateService: TranslateService) {}

  emitChanges(): void {
    this.dateChange.emit(this.formGroup.getRawValue());
  }
}
