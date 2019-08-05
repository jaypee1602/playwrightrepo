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
    add: 'Upload',
    home: 'Dashboard',
    mail: 'Inbox',
    comment: 'Kommentieren'
  };

  @Input() type: string;
  @Input() disabled: boolean;

  constructor() {
  }

  ngOnInit() {
  }

}
