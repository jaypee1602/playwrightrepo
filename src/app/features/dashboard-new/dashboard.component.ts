import { Component, OnInit } from '@angular/core';
import { RefObject } from '@app/core/models';
import { RefObjectService } from '@app/core/services';

// optional import of scroll behaviour
import { UntilDestroy } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  public refObjects$: Observable<RefObject[]>;

  constructor(private refObjectService: RefObjectService) {}

  public ngOnInit(): void {
    this.refObjects$ = this.refObjectService.getAllRefObjects();
  }
}
