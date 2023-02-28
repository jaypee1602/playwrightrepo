import { Component, OnInit } from '@angular/core';
import { untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions, getTransactionAssignsAll } from '@app/core/entities';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { MatchingMediatorService } from '@app/features/bank-accounting/matching/matching-mediator.service';
import { Observable } from 'rxjs';
import { TransactionAssign } from '@app/core/models';
import { MatchingFacadeService } from '@app/features/bank-accounting/matching/matching-facade.service';

@Component({
  selector: 'do-transaction-assign',
  templateUrl: './transaction-assign.component.html',
  styleUrls: ['./transaction-assign.component.scss'],
})
export class TransactionAssignComponent implements OnInit {
  public transactionAssigns$: Observable<TransactionAssign[]>;

  public transactionAssignFilterDates$: Observable<Date[]>;

  public selectedTab: string;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private matchingFacadeService: MatchingFacadeService,
    public matchingMediatorService: MatchingMediatorService,
  ) {}

  public ngOnInit(): void {
    this.transactionAssigns$ = this.store.select(getTransactionAssignsAll);
    this.transactionAssignFilterDates$ = this.matchingFacadeService.getTransactionAssignCreateDate();
  }

  public onDeleteTransactionAssign(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteTransactionAssign', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(EntityActions.TransactionAssignsActions.DeleteTransactionAssign({ id }));
        }
      });
  }

  public selectMonth(dateString: string) {
    console.warn('selectMonth', dateString);
    this.transactionAssigns$ = this.matchingFacadeService.getTransactionAssignsByDate(dateString);
    this.selectedTab = dateString;
  }
}
