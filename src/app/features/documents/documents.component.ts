import { routesList } from '@app/constants';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import {
  EntityActions,
  getCategoriesAll,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
} from '@app/core/entities';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { SummaryDialogComponent } from '@app/features/documents/summary-dialog/summary-dialog.component';
import { InfoUnitService, PartnerService, RefObjectService, JournalEntryService } from '@app/core/services';
import { ALL_CATEGORIES_NAME, Category, InformationUnit } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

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
    private store: Store<State>,
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private partnerService: PartnerService,
    private journalEntryService: JournalEntryService,
    private translateService: TranslateService,
    private refObjectService: RefObjectService,
    private route: ActivatedRoute,
    private router: Router,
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

    this.isLoading$ = store.select(getInfoUnitsIsLoading);

    this.store
      .select(getInfoUnitsAll)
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

  onPreviewDocument(infoUnit: InformationUnit): void {
    const previewFileUrl =
      infoUnit.fileData && this.infoUnitService.getFileDataStreamUrl(infoUnit.fileData.id);
    this.dialog.open(DocumentDialogComponent, {
      width: '900px',
      height: '90vh',
      panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible'],
      data: previewFileUrl,
    });
  }

  onDisplaySummary(infoUnit: InformationUnit): void {
    const { id, refObjectId, costCenter1Id, costCenter2Id, partnerId, accounting } = infoUnit;
    if (costCenter1Id || costCenter2Id) {
      this.store.dispatch(
        EntityActions.CostCentersActions.CostCentersLoad({
          refObjectId,
        }),
      );
    }
    if (refObjectId && accounting.bookingIds.length) {
      this.journalEntryService.loadJournalEntriesByInfoUnitId(id);
    }
    this.dialog.open(SummaryDialogComponent, {
      width: '650px',
      panelClass: ['dialog-centered'],
      data: {
        infoUnit,
        costCenters1$:
          refObjectId && costCenter1Id ? this.store.select(getCostCenters1byRefObjectId, refObjectId) : null,
        costCenters2$:
          refObjectId && costCenter2Id ? this.store.select(getCostCenters2byRefObjectId, refObjectId) : null,
        partner: partnerId ? this.partnerService.getPartnerByID(partnerId) : null,
        journalEntries$:
          refObjectId && accounting.bookingIds.length
            ? this.journalEntryService.getJournalEntriesByInfoUnitId(id)
            : null,
        isRefObjectTypePerson: this.refObjectService.isRefObjectTypePerson(infoUnit.refObjectId),
      },
    });
  }
}
