import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormControl} from '@angular/forms';

@Component({
  selector: 'do-textarea-field',
  templateUrl: './textarea-field.component.html'
})
export class TextareaFieldComponent implements OnInit {

  note = new FormControl();

  @Input() title: string;

  @Output() onCommentChange = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
