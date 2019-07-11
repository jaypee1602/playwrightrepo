import { Observable } from 'rxjs';
import { Component, OnInit } from '@angular/core';
import {select, Store} from '@ngrx/store';
import { State } from '@app/core/store/'
import { ApiService } from '@app/core/services/api.service';
import { InformationUnit } from '@app/core/models/informationUnit.model';
import * as actions from '@app/core/store/unifiedProcessView/unifiedProcessView.actions';
import { getInformationUnits, getSelectedInformationUnit } from '@app/core/store/unifiedProcessView/unifiedProcessView.selectors';


@Component({
  selector: 'app-upv',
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
    this.store.dispatch(actions.loadInformationUnits({ min: 0, max: 600 }));
  }

  selectInfoUnit(informationUnit: InformationUnit) {
    //
  }

  togglePreviewMode() {
    this.showGrid = !this.showGrid;
  }

  selectNextInfoUnit(){
    console.log('selectNextInfoUnit');
  }

  selectPrevInfoUnit(){
    console.log('selectPrevInfoUnit');
  }

}
