import {Component, EventEmitter, Inject, OnInit, Optional, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {CashBook} from '@app/core/models';

@Component({
  selector: 'do-create-cash-book-dialog',
  templateUrl: './upsert-cash-book-dialog.component.html'
})
export class UpsertCashBookDialogComponent implements OnInit {

  formGroup: FormGroup;
  cashBook: CashBook;

  @Output() onUpsertCashBook = new EventEmitter<any>();

  constructor(
    private fb: FormBuilder,
    @Optional() @Inject(MAT_DIALOG_DATA) public dialogData
  ) {
    this.formGroup = this.fb.group({
      id: [null],
      name: [null, Validators.required],
      currency: ['EUR', Validators.required],
      refObjectId: [null, Validators.required]
    });

    this.cashBook = dialogData;
    if (this.cashBook) {
      this.formGroup.patchValue(this.cashBook);
    }
  }

  ngOnInit() {
  }

  upsertCashBook() {
    this.onUpsertCashBook.emit(this.formGroup.value);
  }

}
