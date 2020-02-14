import {Component, OnDestroy, OnInit} from '@angular/core';
import {getCategoriesAll, getInfoUnitsAll, getRefObjectsAll} from '@app/core/entities';
import {Category, InformationUnit, RefObject} from '@app/core/models';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {getIsLoading} from '@app/features/unifiedProcessView';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';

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

  constructor(private store: Store<State>) {
    store.select(getCategoriesAll).subscribe(categories => {
      if (categories.length) {
        this.categories = [...categories];
        const allCategoriesItem = {id: this.allCatName, name: this.allCatName};
        this.categories.unshift(allCategoriesItem);
      }
    });

    this.isLoading$ = store.select(getIsLoading);
    this.refObjects$ = this.store.select(getRefObjectsAll);

    const infoUnitSubscription = this.store.select(getInfoUnitsAll).subscribe(infoUnits => {
      if (infoUnits.length) {
        this.informationUnits = infoUnits;
        this.getInfoUnitsCount(infoUnits);
      }
    });
    this.subscription.add(infoUnitSubscription);
  }

  ngOnInit() {
    this.store.dispatch(actions.loadInformationUnits());
  }

  getIconName(categoryId) {
    switch (categoryId) {
      case this.allCatName:
        return 'library_books';
      case 'Dokumente':
        return 'info';
      case 'Ausgangsrechnung/Ausgangsrechnung':
        return 'menu_book';
      case 'Eingangsrechnung/Eingangsrechnung':
        return 'note_add';
      case 'Lohn':
        return 'money';
      case 'Finanzen':
        return 'attach_money';
      case 'Versicherungen':
        return 'assignment_turned_in';
      case 'Steuern':
        return 'description';
      case 'Vertraege':
        return 'storage';
      case 'Haushalt':
        return 'house';
      case 'Sonstiges':
        return 'more_horiz';
      default:
        return '';
    }
  }

  getInfoUnitsCount(infoUnits) {
    const categories = infoUnits.map(item => item.category).filter(item => !!item);
    const counts = {};
    for (let i = 0; i < categories.length; i++) {
      counts[categories[i]] = 1 + (counts[categories[i]] || 0);
    }
    this.categories.forEach((item: any) => item.count = counts[item.id]);
  }

  selectCategory(category?) {
    this.selectedCategory = category;
    this.filteredInfoUnits = category.id === this.allCatName ?
      this.informationUnits :
      this.informationUnits.filter(item => item.category === category.id);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
