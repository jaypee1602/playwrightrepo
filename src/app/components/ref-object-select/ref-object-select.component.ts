import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {RefObject} from '@app/core/models';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-ref-object-select',
  templateUrl: './ref-object-select.component.html',
  styleUrls: ['./ref-object-select.component.scss']
})
export class RefObjectSelectComponent implements OnInit {

  @Input() refObjects: RefObject[];
  @Input() selectedId: number;

  @Output()
  onSelectRefObject = new EventEmitter<RefObject>();

  @Input()
  public formGroup: FormGroup;

  constructor() {
  }

  ngOnInit() {
  }

  selectRefObject(id) {
    const refObject = this.refObjects.find(refObj => refObj.id === id);
    this.onSelectRefObject.emit(refObject);
  }

}
