import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/constants';
import { RefObject } from '@app/core/models';

@Component({
  selector: 'do-dashboard-ref-object-tabs',
  templateUrl: './dashboard-ref-object-tabs.component.html',
  styleUrls: ['./dashboard-ref-object-tabs.component.scss'],
})
export class DashboardRefObjectTabsComponent {
  @Input() public refObjects: RefObject[];

  public routesList = routesList;

  constructor(private router: Router, private route: ActivatedRoute) {}

  public onRefObjectChange(event): void {
    // eslint-disable-next-line no-plusplus, no-param-reassign
    const index = --event.index;
    const refObject = this.refObjects[index];
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    refObject
      ? this.router.navigate([routesList.dashboard, refObject?.id])
      : this.router.navigate([routesList.dashboard]);
  }
}
