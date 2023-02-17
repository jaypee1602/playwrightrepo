import { Component, OnDestroy, OnInit } from '@angular/core';
import { InformationUnit, Matching, PaymentInstance } from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { State } from '@app/core/store';
import { EntityActions } from '@app/core/entities';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { InfoUnitSummaryService } from '@app/core/services';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService } from '../matching-mediator.service';

@UntilDestroy()
@Component({
  selector: 'do-matched',
  templateUrl: './matched.component.html',
  styleUrls: ['./matched.component.scss'],
})
export class MatchedComponent implements OnInit, OnDestroy {
  public matchingFilterDates$: Observable<Date[]>;

  public matchings$: Observable<Matching[]>;

  public selectedNotMatchedTab: string;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.matchingFilterDates$ = this.matchingFacadeService.getMatchigsCreateDate();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public selectMonth(dateString: string): void {
    this.matchings$ = this.matchingFacadeService.getMatchingsByDate(dateString);
    this.matchingFacadeService.getMatchingsByDate(dateString).subscribe((val) => console.log(val, ' val'));
    this.selectedNotMatchedTab = dateString;
  }

  public deleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.MatchingsActions.DeleteMatching({
              id,
              refObjectId: this.matchingMediatorService?.selectedRefObject?.id,
            }),
          );
        }
      });
  }

  public displaySummary(paymentInstance: PaymentInstance): void {
    if (paymentInstance?.informationUnitId) {
      this.infoUnitFacadeService
        .getInfoUnitById(paymentInstance?.informationUnitId)
        .pipe(untilDestroyed(this))
        .subscribe((informationUnit: InformationUnit) => {
          this.infoUnitSummaryService.openSummaryDialog(informationUnit);
        });
    }
  }
}
