import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'do-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent implements OnInit {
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
    notInited: 'Bezugsobjekt wird eingerichtet',
    star: 'Remove widget',
  };

  signsByType = {
    notInited: 'help',
  };

  @Input() type: string;
  @Input() color = 'primary';
  @Input() disabled: boolean;

  constructor() {
  }

  ngOnInit() {
  }

}
