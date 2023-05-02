import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { MatchingFacadeService } from '../matching-facade.service';

@Injectable({
  providedIn: 'root',
})
export class MatchedResolver implements Resolve<boolean> {
  constructor(private matchingFacadeService: MatchingFacadeService) {}

  public resolve(): Observable<boolean> {
    this.loadMatchings();
    return this.matchingFacadeService.isMatchingsLoading().pipe(take(1));
  }

  public loadMatchings(): void {
    this.matchingFacadeService.loadMatchings();
  }
}
