import { Component, OnInit, signal } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  MatchingMediatorService,
  SelectedRefObject,
} from '@app/features/bank-accounting/matching/matching-mediator.service';
import { filter, Observable } from 'rxjs';
import { MatchingGraphqlService } from '@app/shared/services/graphql';
import { ActivatedRoute, Router } from '@angular/router';
import {
  MatchingConnection,
  MatchingEdge,
  PageChangeEmit,
  PageInfo,
  PageType,
} from '@app/shared/grapql/graphql-types';
import { map, tap } from 'rxjs/operators';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { PageChangedEvent, TealUIModalService, ToastNotificationsService } from '@teal-ui';
import { TranslateService } from '@ngx-translate/core';
import { MatchingApiService } from '@app/shared/services/api';

@UntilDestroy()
@Component({
  selector: 'do-document-assign',
  templateUrl: './document-assign.component.html',
  styleUrls: ['./document-assign.component.scss'],
})
export class DocumentAssignComponent implements OnInit {
  public months: {
    value: string;
    text: string;
    disabled: boolean;
  }[];

  public selectedMonth: string;

  public matching = signal<MatchingEdge[]>([]);

  public data$: Observable<MatchingConnection> = new Observable<MatchingConnection>();

  public loader = false;

  pageInfo: PageInfo;

  constructor(
    private translateService: TranslateService,
    private modalService: TealUIModalService,
    private localizedDatePipe: LocalizedDatePipe,
    public matchingMediatorService: MatchingMediatorService,
    public matchingGraphqlService: MatchingGraphqlService,
    private router: Router,
    private route: ActivatedRoute,
    private matchingApiService: MatchingApiService,
    private toastNotificationsService: ToastNotificationsService,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.getMonth(this.matchingMediatorService.selectedRefObject.id);
    this.route.queryParams.subscribe((params) => {
      this.selectedMonth = params?.selectedTab;
    });
  }

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        untilDestroyed(this),
        filter((refObject: SelectedRefObject) => !!refObject?.nodeType),
      )
      .subscribe(({ id }) => {
        this.getMonth(id);
      });
  }

  getMonth(id: number) {
    this.matchingGraphqlService
      .getMatchingMonths(id.toString(), true)
      .pipe(untilDestroyed(this))
      .subscribe((res) => {
        this.months = res
          .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
          .map((item) => {
            return {
              value: item,
              text: this.localizedDatePipe.transform(item, 'MMMM yyyy'),
              disabled: false,
            };
          });
        this.selectMonth(this.selectedMonth ? this.selectedMonth : this.months[0].value);
      });
  }

  public selectMonth(dateString: string): void {
    this.navigateToMonth(dateString);
    this.selectedMonth = dateString;
    this.getMatching();
  }

  navigateToMonth(month: string) {
    const queryParams = { selectedTab: month };
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
    });
  }

  getMatching(pagingInfo?: PageChangeEmit) {
    this.loader = true;
    this.data$ = this.matchingGraphqlService
      .getDocumentAssign({
        unitId: this.matchingMediatorService.selectedRefObject?.id.toString(),
        month: this.selectedMonth,
        withoutTransactions: true,
        pageContext: {
          cursor: pagingInfo ? pagingInfo?.cursor : null,
          pageType: pagingInfo ? pagingInfo?.pageType : PageType.Next,
          pageSize: 10,
        },
      })
      .valueChanges.pipe(
        untilDestroyed(this),
        tap((result) => {
          if (result.data) {
            this.loader = false;
          }
        }),
        map((result) => result.data?.matchings),
      );
  }

  onDeleteMatching($event: MatchingEdge) {
    this.modalService
      .open(undefined, {
        title: this.translateService.instant('views.matching.documentAssign.resolveBooking'),
        description: this.translateService.instant('views.matching.documentAssign.resolveBookingDesc'),
        submitLabel: this.translateService.instant('views.matching.documentAssign.resolveBooking'),
        closeLabel: this.translateService.instant('actions.cancel'),
        size: 'md',
      })
      .then((result) => {
        if (result) {
          this.loader = true;
          this.matchingApiService.deleteMatching(Number($event.node.id)).subscribe(() => {
            this.toastNotificationsService.addToast({
              type: 'success',
              title: this.translateService.instant('views.matching.documentAssign.deleteNotification'),
            });
            this.matchingGraphqlService.refetchMatching().then(() => {
              this.loader = false;
            });
          });
        }
      });
  }

  handlePageChanged($event: PageChangedEvent) {
    this.getMatching({
      cursor: $event.cursor,
      pageType: $event.pageType,
    });
  }
}
