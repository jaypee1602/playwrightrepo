import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CashBook } from '@app/shared/models';
import { CURRENCY_LIST } from '@app/shared/constants/currency-list.constants';

@Component({
  selector: 'do-create-cash-book-dialog',
  templateUrl: './upsert-cash-book-dialog.component.html',
})
export class UpsertCashBookDialogComponent {
  formGroup: FormGroup;

  cashBook: CashBook;

  @Output() upsertCashBook = new EventEmitter<CashBook>();

  constructor(private fb: FormBuilder, @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: CashBook) {
    this.formGroup = this.fb.group({
      id: [null],
      name: [null, Validators.required],
      currency: [CURRENCY_LIST[0].value, Validators.required],
      refObjectId: [null, Validators.required],
    });

    this.cashBook = dialogData;
    if (this.cashBook) {
      this.formGroup.patchValue(this.cashBook);
    }
  }

  onUpsertCashBook(): void {
    this.upsertCashBook.emit(this.formGroup.value);
  }
}
