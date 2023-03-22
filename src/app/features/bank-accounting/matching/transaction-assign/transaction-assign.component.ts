import { Component, OnInit } from '@angular/core';
import { untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions, getTransactionAssignsAll } from '@app/core/entities';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  MatchingMediatorService,
  SelectedRefObject,
} from '@app/features/bank-accounting/matching/matching-mediator.service';
import { distinctUntilChanged, filter, Observable, skip } from 'rxjs';
import { TransactionAssign } from '@app/core/models';
import { MatchingFacadeService } from '@app/features/bank-accounting/matching/matching-facade.service';
import { RefObjectService } from '@app/core/services';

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
