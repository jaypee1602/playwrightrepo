import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { TranslateModule } from '@ngx-translate/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatFormField } from '@angular/material/form-field';
import { NumberFormatterDirective } from '@app/shared/directives/input-transformation/number-formatter.directive';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LanguageService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
  selector: 'do-table-number-input-filter',
  templateUrl: './table-number-input-filter.component.html',
  styleUrls: ['./table-number-input-filter.component.scss'],
  standalone: true,
  imports: [
    CdkConnectedOverlay,
    TranslateModule,
    MatFormField,
    NumberFormatterDirective,
    ReactiveFormsModule,
  ],
})
export class TableNumberInputFilterComponent implements OnInit {
  @Input() trigger: CdkOverlayOrigin;

  @Input() name: string;

  @Input() value: string;

  @Input() placeHolder: string;

  @Output() filterEvent = new EventEmitter<Record<string, string>>();

  public isOpen: boolean;

  public form: FormGroup;

  public currentLocale = signal<string>('de-DE');

  constructor(
    private fb: FormBuilder,
    private languageService: LanguageService,
  ) {
    this.form = this.fb.group({
      value: [null],
    });

    this.formatAndEmitValueOnFormChange();
  }

  ngOnInit(): void {
    this.currentLocale.set(this.languageService.getCurrentLocale());
    this.form?.get('value')?.setValue(this.value, { emitEvent: false });
  }

  private formatAndEmitValueOnFormChange(): void {
    this.form
      .get('value')
      .valueChanges.pipe(untilDestroyed(this), debounceTime(700), distinctUntilChanged())
      .subscribe((value) => {
        const obj = {};
        if (value?.toString()?.includes('€')) {
          obj[this.name] = this.languageService.cleanUpCurrencyValue(value);
        } else if (value) {
          obj[this.name] = this.languageService.transformNumberBasedOnLang(value);
        } else {
          obj[this.name] = null;
        }
        this.filterEvent.emit(obj);
      });
  }
}
