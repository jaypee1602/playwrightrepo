import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DashboardWidgetType } from '../dashboard-ref-object.interface';

interface DialogData {
  types: DashboardWidgetType[];
  used: string[];
}

@Component({
  selector: 'do-dashboard-ref-object-add-widget-dialog',
  templateUrl: 'add-widget-dialog.component.html',
  styleUrls: ['add-widget-dialog.component.scss'],
})
export class AddWidgetDialogComponent {
  readonly dialogRef = inject(MatDialogRef<AddWidgetDialogComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);

  selectedTypes: DashboardWidgetType[] = [];

  onClickType(type): void {
    if (this._disabled(type)) return;

    const contains = this.selectedTypes.includes(type);
    if (contains) {
      this.selectedTypes = this.selectedTypes.filter((t) => t !== type);
    } else {
      this.selectedTypes = [...this.selectedTypes, type];
    }
  }

  private _disabled(type) {
    return this.data.used.includes(type);
  }

  private _active(type) {
    return this.selectedTypes.includes(type);
  }

  protected itemClasses(type) {
    return [
      'widgets-list-item',
      this._disabled(type) ? 'disabled' : '',
      this._active(type) ? 'active' : '',
    ].join(' ');
  }
}
