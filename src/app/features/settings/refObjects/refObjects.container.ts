import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {RefObject} from '@app/core/models';
import {getRefObjectsTree, getRefObjectsAll} from '@app/core/entities';
import {RefObjActions} from '@app/core/entities/refObjects';
@Component({
  selector: 'do-settings-refObjects-container',
  templateUrl: './refObjects.container.html',
  styleUrls: ['./refObjects.container.scss']
})
export class SettingsRefObjectsContainer implements OnInit {
  refObject$: Observable<RefObject>;
  refNodes: any[] = [];
  refLinks: any[] = [];

  constructor(private store: Store<State>) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.store.select(getRefObjectsAll).subscribe(refList => {
      this.refNodes = refList.map( a => (
        { id: `${a.id}`, label: a.note}
      ));
      const root = refList[0];
      this.refLinks = refList.reduce((acc, node)=>{
        acc = [...acc, ...this.getChildrenLinks(node)]
        return acc;
      }, []);

      console.log('--', this.refLinks);
    });
  }

  getChildrenLinks(node) {
    return node.children.map( child => (
      {
        id: 'a' + child,
        source: '' + node.id,
        target: '' + child,
        label: ''
      }
    ));
  }

  ngOnInit() {
  }

  onSave(refObject) {
      console.log('onSave ', refObject);
      this.store.dispatch(RefObjActions.RefObjectsUpdate({ refObject }));
  };
}
