import { routesList } from '@app/constants';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { getCategoriesAll } from '@app/core/entities';
import { InfoUnitSummaryService } from '@app/core/services';
import { ALL_CATEGORIES_NAME, Category, InformationUnit } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';

declare interface CategoryAugmented extends Category {
  count?: string;
}

@UntilDestroy()
@Component({
  selector: 'do-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss'],
})
export class DocumentsComponent {
  categories: CategoryAugmented[] = [];

  informationUnits: InformationUnit[] = [];

  filteredInfoUnits: InformationUnit[];

  isLoading$: Observable<boolean>;

  selectedCategory: Category;

  allCatName = ALL_CATEGORIES_NAME;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private store: Store<State>,
    private route: ActivatedRoute,
    private translateService: TranslateService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {
    store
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
        }
      });

    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.informationUnits = infoUnits;
        if (this.selectedCategory) {
          this.selectCategory(this.selectedCategory, false);
        }
        this.getInfoUnitsCount(infoUnits);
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

  getInfoUnitsCount(infoUnits: InformationUnit[]): void | CategoryAugmented {
    if (infoUnits.length) {
      const categories = infoUnits.map((item) => item.category).filter((item) => !!item);
      const counts = {};
      for (let i = 0; i < categories.length; i += 1) {
        counts[categories[i]] = 1 + (counts[categories[i]] || 0);
      }
      this.categories = this.categories.map((item: CategoryAugmented) => ({
        ...item,
        count: counts[item.name],
      }));
    } else {
      this.categories = this.categories.map((item: CategoryAugmented) => {
        const newItem = { ...item };
        delete newItem.count;
        return newItem;
      });
    }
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
