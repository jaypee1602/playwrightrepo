import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import Debounce from 'debounce-decorator';

@Component({
  selector: 'do-generic-type-ahead-select',
  templateUrl: './type-ahead-select.component.html',
  styleUrls: ['./type-ahead-select.component.scss'],
})
export class GenericTypeAheadSelectComponent<T> {
  _items: T[] = [];

  _formGroup: FormGroup;

  @Input() set items(items: T[]) {
    this._items = items;
  }

  searchString: string | T = '';

  @Input() displayFn: (item: T) => string;

  @Input() fieldName = 'item';

  @Input() searchLengthLimit = 2;

  @Input() isLoading: boolean;

  @Input() label: string;

  @Input() options: { name: string; isNumber: boolean }[];

  @Input() placeholder = this.translateService.instant('typeAheadSelect.placeholder');

  @Input() disabled: boolean;

  @Input() set selectedItem(selectedItem: T) {
    if (selectedItem) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => {
        this.searchString = selectedItem;
      }, 10);
    }
  }

  get selectedItem(): T {
    return this._formGroup.controls[this.fieldName].value;
  }

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this._formGroup.valueChanges.subscribe((value) => {
        const fieldValue = value[this.fieldName];

        if (!fieldValue) {
          this.searchString = '';
        } else {
          this.searchString = fieldValue;
        }
      });
    }
  }

  @Output() selectedItemChange = new EventEmitter<T>();

  @Output() searchTextChange = new EventEmitter<string>();

  constructor(private fb: FormBuilder, private translateService: TranslateService) {
    this._formGroup = this.fb.group({
      [this.fieldName]: null,
    });
  }

  selectItem(item: T): void {
    if (item) {
      this.selectedItemChange.emit(item);
    }
  }

  @Debounce(300)
  handleSearchChange(): void {
    if (typeof this.searchString === 'string' && this.searchString.length > this.searchLengthLimit) {
      this.searchTextChange.emit(this.searchString);
    }
  }
}
