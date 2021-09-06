import { Component, Output, EventEmitter } from '@angular/core';
import { getImportMappingNameExists } from '@app/core/entities';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@UntilDestroy()
@Component({
  selector: 'do-forward-dialog',
  templateUrl: './mapping-name-dialog.component.html',
})
export class MappingNameDialogComponent {
  mappingName: string;

  isNameExist = false;

  constructor(private store: Store<State>) {}

  @Output() addMappingName = new EventEmitter<string>();

  checkIfNameExistOnTyping(): void {
    this.store
      .select(getImportMappingNameExists, { name: this.mappingName })
      .pipe(untilDestroyed(this))
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
      });
  }

  onSave(): void {
    this.addMappingName.emit(this.mappingName);
  }
}
