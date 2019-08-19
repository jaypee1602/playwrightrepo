import {Component, OnInit, Input} from '@angular/core';
import {RefObject, NodeTypeIds} from '@app/core/models';

@Component({
  selector: 'do-refobj-node',
  templateUrl: './refObjectNode.component.html',
  styleUrls: ['./refObjectNode.component.scss']
})
export class RefObjectNode implements OnInit {
  rootNodeType = NodeTypeIds.RefRoot;
  refObjectTypes = [
    { label: 'Enterprise', id: NodeTypeIds.RefEnterprise},
    { label: 'Person', id: NodeTypeIds.RefPerson},
    { label: 'Estate', id: NodeTypeIds.RefEstate}
  ];


  @Input() refObject: RefObject;

  ngOnInit() {
  }

  addChild() {
    this.refObject.children.push(new RefObject());
  }

  removeChild(child) {
    if (child.id) {
      child.deleted = true;
    } else {
      this.refObject.children = this.refObject.children.filter( refObj => refObj !== child);
    }
  }
}
