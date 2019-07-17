import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-insurance-form',
  templateUrl: './insurance-form.component.html',
  styleUrls: ['./insurance-form.component.scss']
})
export class InsuranceFormComponent implements OnInit {

  @Input()
  public formGroup: FormGroup;

  @Input()
  public categoryId: string;

  constructor() { }

  ngOnInit() {
  }

}
