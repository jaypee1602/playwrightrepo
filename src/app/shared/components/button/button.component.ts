import { Component, Input } from '@angular/core';
import { ThemePalette } from '@angular/material/core/common-behaviors/color';

@Component({
  selector: 'do-button',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  tooltips = {
    save: 'Speichern',
    send: 'Weiterleiten',
    pause: 'Pausieren',
    delete: 'Löschen',
    note_add: 'Upload',
    add: 'Add',
    home: 'Dashboard',
    mail: 'Inbox',
    message: 'Kommentieren',
    settings: 'Settings',
    'circle-remove': 'Remove widget',
  };

  @Input() type: string;

  @Input() color: ThemePalette = 'primary';

  @Input() disabled: boolean;
}
