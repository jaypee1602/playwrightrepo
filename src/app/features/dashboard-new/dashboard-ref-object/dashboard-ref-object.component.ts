import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PartnerType } from '@app/core/models';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'do-dashboard-ref-object',
  templateUrl: './dashboard-ref-object.component.html',
  styleUrls: ['./dashboard-ref-object.component.scss'],
})
export class DashboardRefObjectComponent implements OnInit {
  public refObjectId$: Observable<number>;

  public partnerType = PartnerType;

  constructor(private route: ActivatedRoute) {}

  public ngOnInit(): void {
    this.refObjectId$ = this.route.params.pipe(map((params) => params?.id));
  }
}
