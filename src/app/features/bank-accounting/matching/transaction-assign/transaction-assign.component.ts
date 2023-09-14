import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions } from '@app/store/entities';
import { ConfirmDialogService, RefObjectService } from '@app/shared/services/local';
import { Store } from '@ngrx/store';
import { State, TransactionAssign } from '@app/shared/models';
import {
  MatchingMediatorService,
  SelectedRefObject,
} from '@app/features/bank-accounting/matching/matching-mediator.service';
import { distinctUntilChanged, filter, Observable, skip } from 'rxjs';
import { MatchingFacadeService } from '@app/features/bank-accounting/matching/matching-facade.service';
import { getTransactionAssignsAll } from '@app/store/entities/transactionAssigns';

@UntilDestroy()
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
    private refObjectService: RefObjectService,
    public matchingMediatorService: MatchingMediatorService,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.transactionAssigns$ = this.store.select(getTransactionAssignsAll);
    this.transactionAssignFilterDates$ = this.matchingFacadeService.getTransactionAssignCreateDate();
  }

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        skip(1),
        distinctUntilChanged(),
        filter((refObject: SelectedRefObject) => !!refObject?.nodeType),
        untilDestroyed(this),
      )
      .subscribe(({ id, bankAccountIds, selectedbankAccountIds }) => {
        this.transactionAssigns$ = this.matchingFacadeService.getTransactionAssignsByDate(
          this.selectedTab,
          id,
          selectedbankAccountIds || bankAccountIds,
        );
      });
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
    const refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.transactionAssigns$ = this.matchingFacadeService.getTransactionAssignsByDate(
      dateString,
      refObjectId,
    );
    this.selectedTab = dateString;
  }
}
