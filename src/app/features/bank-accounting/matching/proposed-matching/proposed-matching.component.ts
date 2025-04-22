import { NgIf, PercentPipe } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ComponentsModule } from '@app/shared/components/components.module';
import { DocumentInterface, PageChangeEmit, PageInfo } from '@app/shared/grapql/graphql-types';
import {
  ProposedMatchingConnection,
  ProposedMatchingEdge,
} from '@app/shared/grapql/graphql-types/proposed-matching.graphql-type';
import { CategoriesToTranslate, PaymentInstanceTypes, RefObject } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { ProposedMatchingGraphqlService } from '@app/shared/services/graphql/proposed-matching.graphql.service';
import {
  InfoUnitService,
  InfoUnitSummaryService,
  NotificationService,
  RefObjectService,
  UtilsService,
} from '@app/shared/services/local';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { TranslateModule } from '@ngx-translate/core';
import { distinctUntilChanged, filter, map, take, tap } from 'rxjs';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatchingMediatorService } from '../matching-mediator.service';
import { Sort, SortDirection } from '@angular/material/sort';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { TealUISort, TealUISortComponent } from 'teal-ui/src/lib/components/atomic/sort/sort.component';
import { TealUIButtonComponent } from '@teal-ui';

@UntilDestroy()
@Component({
  selector: 'do-proposed-matching',
  templateUrl: './proposed-matching.component.html',
  styleUrls: ['./proposed-matching.component.scss'],
  standalone: true,
  imports: [
    MatCheckboxModule,
    PipesModule,
    TranslateModule,
    MatProgressSpinnerModule,
    ComponentsModule,
    PercentPipe,
    TealUISortComponent,
    TealUIButtonComponent,
  ],
})
export class ProposedMatchingComponent implements OnInit {
  public proposedMatchings = signal<ProposedMatchingEdge[]>([]);

  public proposedMatchingsLoading = signal<boolean>(false);

  public generateButtonLoading = signal<boolean>(false);

  public proposedMatchingsPageInfo = signal<PageInfo>(null);

  public partiallyComplete = computed(() => {
    const proposedMatchings = this.proposedMatchings();
    return proposedMatchings?.some((matching) => matching.completed) && !this.fullyComplete();
  });

  public fullyComplete = computed(
    () => this.proposedMatchings()?.every((matching) => matching.completed) || false,
  );

  public getSelectedMatchings = computed(
    () =>
      this.proposedMatchings()
        ?.filter((matching) => matching.completed)
        .map((matching) => matching.node.id) || [],
  );

  protected readonly categoriesToTranslate = CategoriesToTranslate;

  public readonly paymentInstanceTypes = PaymentInstanceTypes;

  private refObjectId = signal<number>(null);

  private sortValue = signal<Sort>({ active: 'CONFIDENCE', direction: 'desc' });

  constructor(
    private proposedMatchingGraphqlService: ProposedMatchingGraphqlService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private actions$: Actions,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private utilsService: UtilsService,
    private infoUnitService: InfoUnitService,
    private matchingMediatorService: MatchingMediatorService,
    private refObjectService: RefObjectService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit(): void {
    this.refObjectId.set(this.refObjectService.getLastStoredRefObjectId());
    this.onChangeRefObject();
    this.fetchProposedMatchings();
  }

  private onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        distinctUntilChanged(),
        map((refObject: RefObject) => refObject?.id),
        filter((refObjectId: number) => !!refObjectId),
        untilDestroyed(this),
      )
      .subscribe((refObjectId: number) => {
        if (this.refObjectId() !== refObjectId) {
          this.refObjectId.set(refObjectId);
          this.fetchProposedMatchings();
        }
      });
  }

  public pageChange(pageInfo: PageChangeEmit): void {
    this.fetchProposedMatchings({ pageType: pageInfo.pageType, cursor: pageInfo.cursor });
  }

  public generateNewProposals(): void {
    this.generateButtonLoading.set(true);
    this.proposedMatchingGraphqlService
      .generateProposals()
      .pipe(untilDestroyed(this))
      .subscribe({
        next: () => {
          this.fetchProposedMatchings();
          this.notificationService.open('views.notifications.matchingGenerateSuccess');
          this.generateButtonLoading.set(false);
        },
        error: () => {
          this.notificationService.open('views.notifications.matchingGenerateError', '', 'snackbar-fail');
          this.generateButtonLoading.set(false);
        },
      });
  }

  private fetchProposedMatchings(pageInfo: PageChangeEmit = null): void {
    this.proposedMatchingsLoading.set(true);
    this.proposedMatchingGraphqlService
      .getProposedMatching({
        rejected: false,
        unitId: this.refObjectId(),
        orderBy: this.sortValue().active,
        pageContext: {
          pageType: pageInfo?.pageType,
          cursor: pageInfo?.cursor,
          pageOrder: this.sortValue().direction === 'asc' ? PageOrder.Ascending : PageOrder.Descending,
          pageSize: 10,
        },
      })
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (response: ProposedMatchingConnection) => {
          this.proposedMatchingsLoading.set(false);
          if (!response?.edges?.length && pageInfo?.cursor) {
            this.fetchProposedMatchings();
            return;
          }

          this.proposedMatchingsPageInfo.set(response.pageInfo);
          const formattingData = response.edges.map((value) => ({ ...value, completed: false }));
          this.proposedMatchings.set(formattingData);
        },
        error: () => {
          this.proposedMatchingsLoading.set(false);
        },
      });
  }

  public approveProposedMatchings(ids: string[]): void {
    this.proposedMatchingGraphqlService.approveProposedMatchings(ids).pipe(untilDestroyed(this)).subscribe();
  }

  public rejectProposedMatchings(ids: string[]): void {
    this.proposedMatchingGraphqlService.rejectProposedMatchings(ids).pipe(untilDestroyed(this)).subscribe();
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }

  public getCategoryNumber(document: DocumentInterface): string | number {
    return this.infoUnitService.isCategoryContract(document.category)
      ? document?.contractNumber
      : document?.invoiceNumber;
  }

  public displaySummary(unitId: string): void {
    if (unitId) {
      this.infoUnitFacadeService.loadInfoUnitById(unitId);
      this.actions$
        .pipe(
          untilDestroyed(this),
          take(1),
          ofType(InfoUnitsActions.loadInfoUnitByIdSuccess),
          map(({ infoUnit }) => infoUnit),
          tap((infoUnit) => {
            this.infoUnitSummaryService.openSummaryDialog(infoUnit);
          }),
        )
        .subscribe();
    }
  }

  public updateAllCheckboxes(completed: boolean): void {
    this.proposedMatchings.update((matchings) =>
      matchings.map((matching) => ({
        ...matching,
        completed,
      })),
    );
  }

  public updateCheckbox(completed: boolean, index?: number): void {
    this.proposedMatchings.update((matchings) =>
      matchings.map((matching, i) => (i === index ? { ...matching, completed } : matching)),
    );
  }

  public sort(e: TealUISort) {
    const direction = e === TealUISort.Ascending ? 'asc' : 'desc';
    this.sortValue.set({ active: 'CONFIDENCE', direction: direction as SortDirection });
    this.fetchProposedMatchings();
  }
}
