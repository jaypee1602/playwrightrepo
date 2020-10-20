import {Component, OnDestroy, OnInit} from '@angular/core';
import {getCategoriesAll, getInfoUnitsAll, getRefObjectsAll} from '@app/core/entities';
import {Categories, Category, InformationUnit, RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {getIsLoading} from '@app/features/unifiedProcessView';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {DocumentDialogComponent} from '@app/components/document-dialog/document-dialog.component';
import {MatDialog} from '@angular/material';
import {InfoUnitService} from '@app/core/services';

@Component({
  selector: 'do-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss']
})
export class DocumentsComponent implements OnInit, OnDestroy {

  categories: Category[] = [];
  refObjects$: Observable<RefObject[]>;
  informationUnits: InformationUnit[] = [];
  filteredInfoUnits: InformationUnit[];
  isLoading$: Observable<boolean>;
  selectedCategory: Category;
  allCatName = 'Alle Dokumente';

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService
  ) {
    store.select(getCategoriesAll).subscribe(categories => {
      if (categories.length) {
        this.categories = [...categories];
        const allCategoriesItem = {name: this.allCatName, label: this.allCatName};
        this.categories.unshift(allCategoriesItem);
      }
    });

    this.isLoading$ = store.select(getIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);

    const infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      this.informationUnits = infoUnits;
      if (this.selectedCategory) {
        this.selectCategory(this.selectedCategory);
      }
      this.getInfoUnitsCount(infoUnits);
    });
    this.subscription.add(infoUnitSubscription);
  }

  ngOnInit() {
    this.store.dispatch(actions.loadInformationUnits());
  }

  getIconName(category) {
    switch (category) {
      case this.allCatName:
        return 'library_books';
      case Categories.INCOMING_INVOICE:
        return 'note_add';
      case Categories.OUTGOING_INVOICE:
        return 'menu_book';
      case Categories.CONTRACT:
        return 'storage';
      default:
        return '';
    }
  }

  getInfoUnitsCount(infoUnits) {
    if (infoUnits.length) {
      const categories = infoUnits.map(item => item.category).filter(item => !!item);
      const counts = {};
      for (let i = 0; i < categories.length; i++) {
        counts[categories[i]] = 1 + (counts[categories[i]] || 0);
      }
      this.categories.forEach((item: any) => item.count = counts[item.name]);
    } else {
      this.categories.forEach((item: any) => delete item.count);
    }

  }

  selectCategory(category?) {
    this.selectedCategory = category;
    this.filteredInfoUnits = category.name === this.allCatName ?
      this.informationUnits :
      this.informationUnits.filter(item => item.category === category.name);
  }

  onSelectInfoUnit(infoUnit) {
    const previewFileUrl = infoUnit.fileData && this.infoUnitService.getFileDataStreamUrl(infoUnit.fileData.id);
    this.dialog.open(DocumentDialogComponent, {
      width: '900px',
      height: '90vh',
      panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible'],
      data: previewFileUrl
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
