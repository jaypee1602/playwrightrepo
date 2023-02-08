import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions, getFilteredMatching, getTransactionAssignsAll } from '@app/core/entities';
import {
  InformationUnit,
  InfoUnitStatusString,
  Matching,
  RefObject,
  TransactionAssign,
} from '@app/core/models';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { MatchingDifferenceAction, routesList } from '@app/constants';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { MatchingMediatorService } from './matching-mediator.service';
import { MatchingFacadeService } from './matching-facade.service';

enum NavBar {
  notMatched,
  matched,
  transactionAssigns,
}

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  isInfoUnitsLoading$: Observable<boolean>;

  notMatchedInfoUnits: InformationUnit[] = [];

  matchings$: Observable<Matching[]>;

  clearSelection: Subject<void> = new Subject();

  infoUnits: InformationUnit[];

  transactionAssigns$: Observable<TransactionAssign[]>;

  selectedRefObject: RefObject;

  activeNav = NavBar.notMatched;

  navBar: typeof NavBar = NavBar;

  matchingFilterDates: Date[];

  routesList: typeof routesList;

  constructor(
    private store: Store<State>,
    private changeRef: ChangeDetectorRef,
    private confirmDialogService: ConfirmDialogService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.routesList = routesList;
    this.isInfoUnitsLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.matchings$ = this.matchingFacadeService.getMatchings();
    this.getMatchingFilter();
    this.transactionAssigns$ = this.store.select(getTransactionAssignsAll);
    this.changeRef.detectChanges();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.matchingMediatorService.selectRefObject(refObject);
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(
      refObject?.id,
      InfoUnitStatusString.PAID,
    );
  }

  // move to matched component/module
  public onFilter($event: any) {
    this.matchings$ = this.store.select(getFilteredMatching, $event);
  }

  // move to matched component/module
  public getMatchingFilter() {
    this.matchings$.subscribe((matching: Matching[]) => {
      this.matchingFilterDates = matching?.map((item: any) => new Date(item.created));
    });
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  // check if its working
  updateMatching(
    matchingObj: { paymentInstanceIds: number[]; transactionIds: number[] },
    matchedInfoUnits: InformationUnit[],
  ): void {
    this.store.dispatch(
      EntityActions.MatchingsActions.UpdateMatching({
        ...{
          ...matchingObj,
          informationUnitIds: matchingObj.paymentInstanceIds.filter((id) =>
            matchedInfoUnits.some((unit) => unit.id !== id),
          ),
        },
        differenceAction: MatchingDifferenceAction.PARTIAL_PAYMENT,
        matchingId: matchedInfoUnits[0].matching?.id,
      }),
    );
  }

  // move to matched component/module
  onDeleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.MatchingsActions.DeleteMatching({ id, refObjectId: this.selectedRefObject?.id }),
          );
        }
      });
  }

  // move to transaction-assign component/module

  onDeleteTransactionAssign(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteTransactionAssign', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(EntityActions.TransactionAssignsActions.DeleteTransactionAssign({ id }));
        }
      });
  }
}
