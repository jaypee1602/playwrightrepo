import {Observable} from 'rxjs';
import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {State} from '@app/core/store/';
import {ApiService} from '@app/core/services/api.service';
import {InformationUnit} from '@app/core/models/informationUnit.model';
import * as actions from '@app/core/store/unifiedProcessView/unifiedProcessView.actions';
import {getInformationUnits, getSelectedInformationUnit} from '@app/core/store/unifiedProcessView/unifiedProcessView.selectors';
import {CategoriesLoad} from '@app/core/entities/categories/categories.actions';

@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss']
})
export class UnifiedProcessViewComponent implements OnInit {
  informationUnits$: Observable<InformationUnit[]>;
  selectedInformationUnit$: Observable<InformationUnit>;
  previewFileUrl: string;
  showGrid = true;

  constructor(private store: Store<State>, private apiService: ApiService) {
    this.informationUnits$ = store.select(getInformationUnits);
    this.selectedInformationUnit$ = store.select(getSelectedInformationUnit);
  }

  ngOnInit() {
    // this.store.dispatch(CategoriesLoad());
    this.store.dispatch(actions.loadInformationUnits({min: 0, max: 600}));
  }

  selectInfoUnit(informationUnit: InformationUnit) {
    const {id} = informationUnit;
    this.store.dispatch(actions.selectInformationUnit({id}));
  }

  togglePreviewMode() {
    this.showGrid = !this.showGrid;
  }

  selectNextInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({order: 1}));
  }

  selectPrevInfoUnit() {
    this.store.dispatch(actions.selectNextInformationUnit({order: -1}));
  }

  deleteInfoUnit() {
    this.store.dispatch(actions.deleteInformationUnit());
  }
}
