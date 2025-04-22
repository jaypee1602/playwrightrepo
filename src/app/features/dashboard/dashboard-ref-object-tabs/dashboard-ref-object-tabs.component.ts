import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { RefObject } from '@app/shared/models';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, map, tap } from 'rxjs';
import { DashboardService } from '../dashboard.service';

@UntilDestroy()
@Component({
  selector: 'do-dashboard-ref-object-tabs',
  templateUrl: './dashboard-ref-object-tabs.component.html',
  styleUrls: ['./dashboard-ref-object-tabs.component.scss'],
})
export class DashboardRefObjectTabsComponent implements OnInit {
  public routesList = routesList;

  public selectedTabIndex$: Observable<number>;

  private _refObjects: RefObject[];

  @Input()
  public set refObjects(value: RefObject[]) {
    this._refObjects = value;
    this.setSelectedTabIndex();
  }

  public get refObjects(): RefObject[] {
    return this._refObjects;
  }

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: DashboardService,
  ) {}

  protected disabled$ = this.service.editing$.pipe(untilDestroyed(this));

  public ngOnInit(): void {
    this.setSelectedTabIndex();
    this.router.events.pipe(untilDestroyed(this)).subscribe(() => {
      this.setSelectedTabIndex();
    });
  }

  public setSelectedTabIndex(): void {
    this.selectedTabIndex$ = this.route?.firstChild?.params?.pipe(
      map((params) => this.refObjects?.findIndex((refObject) => refObject.id === +params.id) ?? 0),
      map((index) => index + 1),
    );
  }

  public onRefObjectChange(event): void {
    const index = --event.index;
    const refObject = this.refObjects[index];
    const isFinAssets = this.router.url.includes(this.routesList.financialAssets);
    const refObjId = +this.route.firstChild.snapshot.paramMap.get('id');

    if (isFinAssets && refObjId === refObject?.id) {
      this.router.navigate([routesList.dashboard, refObject?.id, routesList.financialAssets]);
    } else if (refObject) {
      this.router.navigate([routesList.dashboard, refObject.id]);
    } else {
      this.router.navigate([routesList.dashboard]);
    }
  }
}
