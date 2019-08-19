import {Component, OnInit, Input, Output, EventEmitter} from '@angular/core';
import {RefObject} from '@app/core/models';

@Component({
  selector: 'do-settings-refobjects',
  templateUrl: './refObjects.component.html'
})
export class SettingsRefObjComponent implements OnInit {

  @Input()
  refObject: RefObject;

  @Output()
  onSave = new EventEmitter<RefObject>();

  onSaveClick() {
    this.onSave.emit(this.refObject);
  }

  ngOnInit() {
  }

}
