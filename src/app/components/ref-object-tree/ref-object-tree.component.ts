import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { getRefObjectsAll } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { RefObjectsState } from '@app/core/entities/refObjects';
import { RefObject } from '@app/core/models';

@Component({
  selector: 'do-ref-object-tree',
  templateUrl: './ref-object-tree.component.html',
  styleUrls: ['./ref-object-tree.component.scss']
})
export class RefObjectTreeComponent implements OnInit {

  @Input()
  selectedId: number;

  @Output()
  selectedRefObject = new EventEmitter<RefObject>();

  refObjects: RefObject[];

  constructor(private store: Store<RefObjectsState>) {
    this.store.select(getRefObjectsAll).subscribe((data: any) => {
      console.log('data', data);
      this.refObjects = data;
    });
  }

  ngOnInit() {
  }

  selectRefObject(event) {
    this.selectedRefObject.emit(event.value);
  }

}
