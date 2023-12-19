import { Component, Input } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'do-button',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  tooltips = {
    save: this.translate.instant('actions.save'),
    send: this.translate.instant('infoUnit.forward'),
    pause: this.translate.instant('views.dialogues.pause'),
    delete: this.translate.instant('actions.remove'),
    note_add: this.translate.instant('views.dialogues.uploadDialogue.upload'),
    add: this.translate.instant('actions.add'),
    home: this.translate.instant('navigation.dashboard'),
    mail: this.translate.instant('labels.inbox'),
    message: this.translate.instant('views.dialogues.comment'),
    settings: this.translate.instant('navigation.settings'),
    'circle-remove': this.translate.instant('views.dashboard.removeWidget'),
  };

  @Input() type: string;

  @Input() color: ThemePalette = 'primary';

  @Input() disabled: boolean;

  constructor(private translate: TranslateService) {}
}
