import { Component, Input } from '@angular/core';

@Component({
  selector: 'do-button',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  tooltips = {
    save: 'Speichern',
    forward: 'Weiterleiten',
    pause: 'Pausieren',
    delete: 'Löschen',
    note_add: 'Upload',
    add: 'Add',
    home: 'Dashboard',
    mail: 'Inbox',
    comment: 'Kommentieren',
    settings: 'Settings',
    star: 'Remove widget',
  };

  @Input() type: string;

  @Input() color = 'primary';

  @Input() disabled: boolean;
}
