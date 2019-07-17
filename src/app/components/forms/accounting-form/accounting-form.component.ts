import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-accounting-form',
  templateUrl: './accounting-form.component.html',
  styleUrls: ['./accounting-form.component.scss']
})
export class AccountingFormComponent implements OnInit {

  @Input()
  public formGroup: FormGroup;

  @Input()
  public categoryId: string;

  constructor() {
  }

  ngOnInit() {
  }

}
