import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {CashBook} from '@app/core/models';

@Component({
  selector: 'do-upsert-cash-book',
  templateUrl: './upsert-cash-book.component.html'
})
export class UpsertCashBookComponent implements OnInit {

  @Input() formGroup: FormGroup;

  @Input() set cashBook(cashBook: CashBook) {
    if (cashBook) {
      this.formGroup.reset();
      this.formGroup.patchValue(cashBook);
    }
  }

  @Output() onUpsertCashBook = new EventEmitter<CashBook>();

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [null],
      name: [null, Validators.required],
      currency: [null, Validators.required],
      refObjectId: [null, Validators.required]
    });
  }

  ngOnInit() {
  }

  upsertCashBook() {
    this.onUpsertCashBook.emit(this.formGroup.value);
  }

}
