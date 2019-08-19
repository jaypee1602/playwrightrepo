import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss']
})
export class PartnerFieldsComponent implements OnInit {

  form: FormGroup;
  errorMsg = 'A partner with that name already exists';

  @Input() public isNameExist: boolean;

  @Input() set formGroup(formGroup: FormGroup) {
    this.form = formGroup;
  }

  constructor() {
  }

  ngOnInit() {
  }

}
