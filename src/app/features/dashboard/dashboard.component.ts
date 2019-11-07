import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getRefObjectsAll, getRefObjectsTree} from '@app/core/entities';
import { DndDropEvent, DropEffect } from 'ngx-drag-drop';

import { polyfill } from 'mobile-drag-drop';
// optional import of scroll behaviour
import { scrollBehaviourDragImageTranslateOverride } from 'mobile-drag-drop/scroll-behaviour';

declare interface WidgetDescriptor {
  type: string;
  size: number;
  disabled?: boolean;
}

@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  refObject$: Observable<RefObject>;
  chartData: any;
  refObjects: any;

  widgetsList = [
    { type: 'taskManager', size: 1 },
    { type: 'organigram', size: 1 },
    { type: 'overviewChart', size: 2 },
    { type: 'openPositions', size: 1 },
    { type: 'guv', size: 1 },
    { type: 'bankBalance', size: 1 },
    { type: 'transactionsWidget', size: 1 },
    { type: 'liquidity', size: 1 },
  ];

  layout = {
    container: 'row',
    list: 'row',
    dndHorizontal: true
  };

  draggingIsAllowed = false;
  animationEnds = false;

  constructor(
    private store: Store<State>
  ) {
    this.refObject$ = this.store.select(getRefObjectsTree);
    this.store.select(getRefObjectsAll).subscribe(refList => {
      this.refObjects = refList;
      this.showGraph();
    });

    // DnD mobile support
    polyfill( {
      // use this to make use of the scroll behaviour
      dragImageTranslateOverride: scrollBehaviourDragImageTranslateOverride
    } );

    // workaround to make scroll prevent work in iOS Safari > 10
    try {
      window.addEventListener('touchmove', () => { }, { passive: false } );
    } catch (e) { }
  }


  saveLayout() {
    this.animationEnds = true;
    this.draggingIsAllowed = false;
    setTimeout(() => this.animationEnds = false, 1000);
  }

  getLinks(refObject) {
    return refObject.childrenIds.map(item => (
      {
        id: 'id' + refObject.id + item,
        source: '' + refObject.id,
        target: '' + item,
      }
    ));
  }

  getNodes(refObject) {
    return ({id: `${refObject.id}`, label: refObject.name || `${refObject.firstName} ${refObject.lastName}`});
  }

  ngOnInit() {
  }

  showGraph() {
    let links = [];
    const nodes = [];

    this.refObjects.forEach((refObject: any) => {
      nodes.push(this.getNodes(refObject));
      if (refObject.childrenIds && refObject.childrenIds.length) {
        links = [...links, ...this.getLinks(refObject)];
      }
    });

    this.chartData = {
      nodes,
      links
    };

  }
  // DnD section
  onDragged(item: any) {
    const index = this.widgetsList.indexOf( item );
    this.widgetsList.splice( index, 1 );
  }

  onDrop(event: DndDropEvent) {
    const index = event.index > -1 ? event.index : this.widgetsList.length;
    this.widgetsList.splice( index, 0, event.data );
  }
}
