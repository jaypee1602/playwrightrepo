import { Component, Input, OnInit } from '@angular/core';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { AccountTotalsDescriptor } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, combineLatest, map, mergeMap, Observable, Subject } from 'rxjs';
import {
  PartnerCreditorsWidgetData,
  PartnerCreditorsWidgetDataBreakdown,
} from './partner-creditors-widget.interface';
import { PartnerCreditorsWidgetService } from './partner-creditors-widget.service';

interface TotalAmountAccounts {
  refObjectId: number;
  amountCalculations: AccountTotalsDescriptor[];
}

@UntilDestroy()
@Component({
  selector: 'do-partner-creditors-widget',
  templateUrl: './partner-creditors-widget.component.html',
  styleUrls: ['./partner-creditors-widget.component.scss'],
})
export class PartnerCreditorsWidgetComponent implements OnInit {
  unitId$: Subject<number> = new BehaviorSubject<number>(null);
  orderBy$: BehaviorSubject<PageOrder> = new BehaviorSubject<PageOrder>(PageOrder.Descending);
  limit$: Subject<number> = new BehaviorSubject<number>(6);

  loading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  hasError$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  data$: BehaviorSubject<PartnerCreditorsWidgetData> = new BehaviorSubject<PartnerCreditorsWidgetData>(null);

  total: Observable<number> = this.data$.pipe(map((data) => data?.total));
  items: Observable<PartnerCreditorsWidgetDataBreakdown[]> = this.data$.pipe(map((data) => data?.breakdown));
  orderByDesc$: Observable<boolean> = this.orderBy$.pipe(map((orderBy) => orderBy === PageOrder.Descending));

  @Input()
  set unitId(value: number) {
    this.unitId$.next(value);
  }

  constructor(private service: PartnerCreditorsWidgetService) {}

  ngOnInit(): void {
    combineLatest([this.unitId$, this.orderBy$, this.limit$])
      .pipe(
        untilDestroyed(this),
        mergeMap(([unitId, orderBy, limit]) => {
          this.loading$.next(true);
          return this.service.getData({ unitId, orderBy, limit });
        }),
      )
      .subscribe((data) => {
        this.loading$.next(data.loading);
        this.hasError$.next(data.hasError);
        this.data$.next(data as PartnerCreditorsWidgetData);
      });
  }

  toggleOrderBy(): void {
    const currentDesc = this.orderBy$.value === PageOrder.Descending;
    this.orderBy$.next(currentDesc ? PageOrder.Ascending : PageOrder.Descending);
  }
}
