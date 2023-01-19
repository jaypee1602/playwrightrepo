import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'do-dashboard-ref-object',
  templateUrl: './dashboard-ref-object.component.html',
})
export class DashboardRefObjectComponent implements OnInit {
  public refObjectId$: Observable<number>;

  constructor(private route: ActivatedRoute) {}

  public ngOnInit(): void {
    this.refObjectId$ = this.route.params.pipe(map((params) => params?.id));
  }
}
