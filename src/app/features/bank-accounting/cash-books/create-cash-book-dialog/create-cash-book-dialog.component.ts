import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'do-create-cash-book-dialog',
  templateUrl: './create-cash-book-dialog.component.html'
})
export class CreateCashBookDialogComponent implements OnInit {

  formGroup: FormGroup;

  @Output() onCreateCashBook = new EventEmitter<any>();

  constructor(
    private fb: FormBuilder
  ) {
    this.formGroup = this.fb.group({
      name: [null, Validators.required],
      currency: ['EUR', Validators.required],
      refObjectId: [null, Validators.required]
    });
  }

  ngOnInit() {
  }

  createCashBook() {
    this.onCreateCashBook.emit(this.formGroup.value);
  }

}
