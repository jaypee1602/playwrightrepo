import { Component, OnInit } from '@angular/core';
import { Matching } from '@app/core/models';
import { Observable } from 'rxjs';
import { MatchingFacadeService } from '../matching-facade.service';

@Component({
  selector: 'do-matched',
  templateUrl: './matched.component.html',
  styleUrls: ['./matched.component.scss'],
})
export class MatchedComponent implements OnInit {
  public matchingFilterDates$: Observable<Date[]>;

  public matchings$: Observable<Matching[]>;

  public selectedNotMatchedTab: string;

  constructor(private matchingFacadeService: MatchingFacadeService) {}

  public ngOnInit(): void {
    this.matchingFilterDates$ = this.matchingFacadeService.getMatchigsCreateDate();
  }

  public selectMonth(dateString: string): void {
    this.matchings$ = this.matchingFacadeService.getMatchingsByDate(dateString);
    this.selectedNotMatchedTab = dateString;
  }
}
