import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ImportMapping } from '@app/shared/models';

@Component({
  selector: 'do-mapping-select',
  templateUrl: './mapping-select.component.html',
})
export class MappingSelectComponent {
  @Input() mappings: ImportMapping[];

  @Input() disabled: boolean;

  @Input() label: string;

  @Input() selectedValue: ImportMapping;

  @Output() selectMapping = new EventEmitter();

  onSelectMapping(mapping: ImportMapping): void {
    this.selectMapping.emit(mapping);
  }
}
