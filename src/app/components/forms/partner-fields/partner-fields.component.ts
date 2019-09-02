import {Component, Input, OnInit} from '@angular/core';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-partner-fields',
  templateUrl: './partner-fields.component.html',
  styleUrls: ['./partner-fields.component.scss']
})
export class PartnerFieldsComponent implements OnInit {

  errorMsg = 'A partner with that name already exists';

  @Input() public isNameExist: boolean;

  @Input() formGroup: FormGroup;

  constructor() {
  }

  ngOnInit() {
  }

}
