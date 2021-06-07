import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'do-forward-dialog',
  templateUrl: './mapping-name-dialog.component.html',
})
export class MappingNameDialogComponent {
  mappingName: string;

  @Output() addMappingName = new EventEmitter<string>();

  onSave() {
    this.addMappingName.emit(this.mappingName);
  }
}
