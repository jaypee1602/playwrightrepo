import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'do-textarea-field',
  templateUrl: './textarea-field.component.html',
})
export class TextareaFieldComponent {
  note = new FormControl();

  @Input() title: string;

  @Output() commentChange = new EventEmitter();
}
