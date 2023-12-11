import { Component, EventEmitter, Input, Output } from '@angular/core';
import { routesList } from '@app/shared/constants';
import { MatExpansionPanel } from '@angular/material/expansion';
import { WorkspaceModel } from '@app/shared/models/workspace.model';

@Component({
  selector: 'do-sidenav-menu',
  templateUrl: './sidenav-menu.component.html',
  styleUrls: ['./sidenav-menu.component.scss'],
})
export class SidenavMenuComponent {
  routesList = routesList;

  @Input() isUserAdmin: boolean;

  @Input() tenants: WorkspaceModel[];

  @Input() selectedTenant: string;

  @Output() selectTenant = new EventEmitter<WorkspaceModel>();

  afterExpand(panel: MatExpansionPanel): void {
    if (panel?._body) {
      panel._body.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
