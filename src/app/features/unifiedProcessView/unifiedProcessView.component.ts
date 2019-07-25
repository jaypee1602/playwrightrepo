import {Observable} from 'rxjs';
import {Component, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store/';
import {InformationUnit} from '@app/core/models/informationUnit.model';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {
  getErrorMessage,
  getInformationUnits,
  getLoading,
  getSelectedInformationUnit
} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {InfoUnitFormComponent} from '@app/components/info-unit-form/info-unit-form.component';

@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss']
})
export class UnifiedProcessViewComponent implements OnInit {
  informationUnits$: Observable<InformationUnit[]>;
  selectedInformationUnit$: Observable<InformationUnit>;
  showGrid = true;
  isLoading$: Observable<boolean>;
  errorMessage$: Observable<string>;

  @ViewChild(InfoUnitFormComponent, {static: false})
  private infoUnitForm: InfoUnitFormComponent;

  constructor(private store: Store<State>) {
    this.informationUnits$ = store.select(getInformationUnits);
    this.selectedInformationUnit$ = store.select(getSelectedInformationUnit);
    this.isLoading$ = store.select(getLoading);
    this.errorMessage$ = store.select(getErrorMessage);
  }

  ngOnInit() {
    this.store.dispatch(actions.loadInformationUnits());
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

  deleteInfoUnit(infoUnit) {
    this.store.dispatch(actions.deleteInformationUnit({ infoUnit }));
  }

  forwardInfoUnit(infoUnit) {
    this.store.dispatch(actions.forwardInfoUnit({ infoUnit }));
  }

  saveInfoUnit() {
    this.store.dispatch(actions.saveInfoUnit({ infoUnit: this.infoUnitForm.getFormValues() }));
  }

  uploadFiles(uploadData) {
    this.store.dispatch(actions.uploadFile({uploadData}));
  }
}
