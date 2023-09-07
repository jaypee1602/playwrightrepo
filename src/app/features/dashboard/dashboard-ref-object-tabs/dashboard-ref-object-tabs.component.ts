import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { RefObject } from '@app/shared/models';
import { map, Observable } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-dashboard-ref-object-tabs',
  templateUrl: './dashboard-ref-object-tabs.component.html',
  styleUrls: ['./dashboard-ref-object-tabs.component.scss'],
})
export class DashboardRefObjectTabsComponent implements OnInit {
  public routesList = routesList;

  public selectedTabIndex$: Observable<number>;

  @Input() public refObjects: RefObject[];

  constructor(private router: Router, private route: ActivatedRoute) {}

  public ngOnInit(): void {
    this.setSelectedTabIndex();
    this.router.events.pipe(untilDestroyed(this)).subscribe(() => {
      this.setSelectedTabIndex();
    });
  }

  public setSelectedTabIndex(): void {
    this.selectedTabIndex$ = this.route?.firstChild?.params?.pipe(
      map((params) => this.refObjects.findIndex((refObject) => refObject.id === +params.id)),
      map((index) => index + 1),
    );
  }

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
