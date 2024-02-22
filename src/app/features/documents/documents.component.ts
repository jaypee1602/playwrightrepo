import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import {
  ALL_CATEGORIES_NAME,
  Categories,
  CategoriesCount,
  Category,
  DocumentCounts,
  FinancialAsset,
  FinancialAssetsBatchIds,
  InformationUnit,
  State,
} from '@app/shared/models';
import { GeneralApiService } from '@app/shared/services/api';
import { InfoUnitFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { InfoUnitSummaryService } from '@app/shared/services/local';
import { getCategoriesAll } from '@app/store/entities/categories';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { Observable, filter } from 'rxjs';

declare interface CategoryAugmented extends Category {
  count?: string;
}

@UntilDestroy()
@Component({
  selector: 'do-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss'],
})
export class DocumentsComponent implements OnInit {
  categories: CategoryAugmented[] = [];

  informationUnits: InformationUnit[] = [];

  isLoading$: Observable<boolean>;

  selectedCategory: Category;

  allCatName = ALL_CATEGORIES_NAME;

  documentCounts: DocumentCounts;

  public financialAssets: FinancialAsset[] = [];

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private store: Store<State>,
    private route: ActivatedRoute,
    private translateService: TranslateService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private generalApiService: GeneralApiService,
    private financialAssetFacadeService: FinancialAssetsFacadeService,
  ) {
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.informationUnits = infoUnits;

        this.fetchBatchFinancialAssets();

        if (this.selectedCategory) {
          this.selectCategory(this.selectedCategory, false);
        }
      });

    this.watchFinancialAssets();

    this.route.paramMap.pipe(untilDestroyed(this)).subscribe((params) => {
      const categoryName = params.get('category');

      if (categoryName) {
        const foundCategory = this.categories.find(
          (category) => category.name.toLowerCase() === categoryName.toLowerCase(),
        );
        if (foundCategory && foundCategory !== this.selectedCategory) {
          this.selectCategory(foundCategory, false);
        }
      }
    });
  }

  ngOnInit() {
    this.store
      .select(getCategoriesAll)
      .pipe(untilDestroyed(this))
      .subscribe((categories) => {
        if (categories.length) {
          this.categories = [...categories];
          const allCategoriesItem: Partial<Category> = {
            name: this.allCatName,
            label: this.translateService.instant('categoriesLabels.ALL_CATEGORIES_NAME'),
          };
          this.categories.unshift(allCategoriesItem);
          this.getDocumentCounts();
        }
      });

    this.getInfoUnits();
  }

  getDocumentCounts(): void {
    this.generalApiService.getDocumentCounts().valueChanges.subscribe((res) => {
      this.documentCounts = res.data.documentCounts;
      this.getInfoUnitsCount();
    });
  }

  private getFinancialAssetNameForInfoUnit(): void {
    this.informationUnits = this.informationUnits.map((infoUnit) => {
      return {
        ...infoUnit,
        financialAssetName:
          this.financialAssets.find((financialAsset) => financialAsset?.id === infoUnit?.financialAssetId)
            ?.name || '-',
      };
    });
  }

  private watchFinancialAssets(): void {
    this.financialAssetFacadeService.getFinanceAssets().subscribe((financialAssets) => {
      this.financialAssets = financialAssets;

      this.getFinancialAssetNameForInfoUnit();
    });
  }

  private fetchBatchFinancialAssets(): void {
    if (this.informationUnits?.length) {
      this.financialAssetFacadeService.fetchBatchFinancialAssets(this.getIdsForFetchBatchFinancialAssets());
    }
  }

  private getIdsForFetchBatchFinancialAssets(): FinancialAssetsBatchIds[] {
    return this.informationUnits
      .map(({ refObjectId, financialAssetId }) => ({ refObjectId, financialAssetId }))
      .filter((batchId) => batchId?.financialAssetId);
  }

  getInfoUnitsCount(): void | CategoryAugmented {
    this.categories = this.categories.map((item: CategoryAugmented) => ({
      ...item,
      count: this.documentCounts[CategoriesCount[item.name]],
      test: CategoriesCount[item.name],
    }));
  }

  selectCategory(category?: Category, setUrl = true): void {
    this.selectedCategory = category;
    if (setUrl) {
      this.router.navigate([routesList.documents, category.name.toLowerCase()], {
        queryParams: this.route.snapshot.queryParams,
        queryParamsHandling: 'merge',
      });
    }
  }

  onDisplaySummary(infoUnit: InformationUnit): void {
    if (infoUnit?.id) {
      this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(infoUnit.id);
    }
    this.infoUnitSummaryService.openSummaryDialog(infoUnit);
  }

  public onPaginate({ currentPageNumber, pageSize }: { currentPageNumber: number; pageSize: number }) {
    const params = { ...this.route.snapshot.queryParams };
    params.currentPageNumber = currentPageNumber;
    params.pageSize = pageSize;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  private fetchInfoUnitsWithCategoryName(): void {
    const getCategoryNameFromUrl = this.route.snapshot?.paramMap?.get('category')?.toUpperCase();
    const getCategoryName = Categories[getCategoryNameFromUrl];

    if (getCategoryName || getCategoryNameFromUrl?.toUpperCase() === this.allCatName) {
      const infoUnitStatus = this.route.snapshot.data?.infoUnitStatus;
      const getPageSize = this.route.snapshot?.queryParamMap?.get('pageSize') || '10';
      const getPageNumber = this.route.snapshot?.queryParamMap?.get('currentPageNumber') || '0';
      this.infoUnitFacadeService.loadInfoUnits(
        false,
        infoUnitStatus?.min,
        infoUnitStatus?.max,
        getPageNumber,
        getPageSize,
        '',
        '',
        getCategoryName,
      );
    } else {
      this.selectedCategory = null;
    }
  }

  private getInfoUnits(): void {
    this.fetchInfoUnitsWithCategoryName();
    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((event) => event instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.fetchInfoUnitsWithCategoryName();
      });
  }
}
