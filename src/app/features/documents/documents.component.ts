import { routesList } from '@app/shared/constants';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { getCategoriesAll } from '@app/store/entities/categories';
import { InfoUnitSummaryService } from '@app/shared/services/local';
import {
  ALL_CATEGORIES_NAME,
  CategoriesCount,
  Category,
  DocumentCounts,
  InformationUnit,
  State,
} from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { InfoUnitFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { GeneralApiService } from '@app/shared/services/api';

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

  filteredInfoUnits: InformationUnit[];

  isLoading$: Observable<boolean>;

  selectedCategory: Category;

  allCatName = ALL_CATEGORIES_NAME;

  documentCounts: DocumentCounts;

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
  ) {
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.informationUnits = infoUnits;
        if (this.selectedCategory) {
          this.selectCategory(this.selectedCategory, false);
        }
      });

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
  }

  getDocumentCounts(): void {
    this.generalApiService.getDocumentCounts().valueChanges.subscribe((res) => {
      this.documentCounts = res.data.documentCounts;
      this.getInfoUnitsCount();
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
      this.router.navigate([routesList.documents, category.name.toLowerCase()]);
    }
    this.filteredInfoUnits =
      category.name === this.allCatName
        ? this.informationUnits
        : this.informationUnits.filter((item) => item.category === category.name);
  }

  onDisplaySummary(infoUnit: InformationUnit): void {
    if (infoUnit?.id) {
      this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(infoUnit.id);
    }
    this.infoUnitSummaryService.openSummaryDialog(infoUnit);
  }
}
