import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import {
  ALL_CATEGORIES_NAME,
  Categories,
  CategoriesCount,
  Category,
  DocumentCounts,
  FinancialAsset,
  InformationUnit,
  LoadInfoUnitsParams,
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
import { Observable, combineLatest, filter } from 'rxjs';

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

  routesList: typeof routesList;

  routeCategory: string;

  public financialAssets: FinancialAsset[] = [];

  private infoUnitsFilterValues = {};

  get getSelectedCategory(): Categories {
    const getCategoryNameFromUrl = this.route.snapshot?.paramMap?.get('category')?.toUpperCase();
    return Categories[getCategoryNameFromUrl];
  }

  get categoryIsValid(): boolean {
    const getCategoryNameFromUrl = this.route.snapshot?.paramMap?.get('category')?.toUpperCase();

    return Boolean(this.getSelectedCategory) || getCategoryNameFromUrl?.toUpperCase() === this.allCatName;
  }

  constructor(
    private router: Router,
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

    combineLatest([
      this.infoUnitFacadeService.getInfoUnits(),
      this.financialAssetFacadeService.getFinanceAssets(),
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([infoUnits, finAssets]) => {
        this.informationUnits = infoUnits;
        this.financialAssets = finAssets;

        if (this.selectedCategory) {
          this.selectCategory(this.selectedCategory, false);
        }

        this.getFinancialAssetNameForInfoUnit();
      });

    this.route.paramMap.pipe(untilDestroyed(this)).subscribe((params) => {
      const categoryName = params.get('category');

      if (categoryName) {
        this.routeCategory = categoryName.toUpperCase();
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
    this.routesList = routesList;
    this.getInfoUnits();
    this.financialAssetFacadeService.fetchFinancialAssets();
    this.watchCategories();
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

  private watchCategories(): void {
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
      this.infoUnitsFilterValues = {};
      this.router.navigate([routesList.documents, category.name.toLowerCase()], {
        queryParams: {
          ...this.route.snapshot.queryParams,
          currentPageNumber: 0,
        },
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

  public onPaginate({
    currentPageNumber,
    pageSize,
    sortProperty,
    sortDirection,
  }: {
    currentPageNumber: number;
    pageSize: number;
    sortProperty: string;
    sortDirection: string;
  }) {
    const params = { ...this.route.snapshot.queryParams };
    params.currentPageNumber = currentPageNumber;
    params.pageSize = pageSize;
    if (sortDirection) {
      params.sort = `${sortProperty},${sortDirection}`;
    } else {
      params.sort = '';
    }

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  private returnFormattedArrayFromsString(value: string): (number | string)[] {
    return value
      ?.split(',')
      ?.map((item) => (!isNaN(Number(item.trim())) ? Number(item.trim()) : item.trim()));
  }

  private readFiltersFromQueryParams(): void {
    const pageSize = this.route.snapshot?.queryParamMap?.get('pageSize') || '10';
    const pageNumber = this.route.snapshot?.queryParamMap?.get('currentPageNumber') || '0';
    const financialAssetId = this.route.snapshot?.queryParamMap?.get('financialAssetId');
    const refObjectId = this.route.snapshot?.queryParamMap?.get('refObjectId');
    const status = this.route.snapshot?.queryParamMap?.get('status');
    const partnerId = this.route.snapshot?.queryParamMap?.get('partnerId');
    const sort = this.route.snapshot?.queryParamMap?.get('sort');
    const category = this.getSelectedCategory;

    this.infoUnitsFilterValues = {
      page: pageNumber,
      size: pageSize,
      financialAssetId: this.returnFormattedArrayFromsString(financialAssetId),
      refObjectId: this.returnFormattedArrayFromsString(refObjectId),
      status: this.returnFormattedArrayFromsString(status),
      partnerId: this.returnFormattedArrayFromsString(partnerId),
      category,
      sort,
    };
  }

  private fetchInfoUnitsWithCategoryName(): void {
    this.readFiltersFromQueryParams();

    if (this.categoryIsValid) {
      this.infoUnitFacadeService.loadInfoUnits({ ...this.infoUnitsFilterValues });
    } else {
      this.selectedCategory = null;
    }
  }

  public onFilterSelect(infoUnitParams: LoadInfoUnitsParams): void {
    const filterValuesToString = {
      currentPageNumber: '0',
    };
    Object.keys(infoUnitParams).forEach((key) => {
      filterValuesToString[key] = infoUnitParams[key]?.toString() || null;
    });

    this.router.navigate([], {
      queryParams: filterValuesToString,
      queryParamsHandling: 'merge',
      relativeTo: this.route,
    });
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
