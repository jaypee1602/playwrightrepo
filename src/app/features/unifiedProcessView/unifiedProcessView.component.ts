import {Observable} from 'rxjs';
import {Component, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store/';
import {InformationUnit} from '@app/core/models/informationUnit.model';
import * as actions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import {getInformationUnits, getSelectedInformationUnit} from '@app/features/unifiedProcessView/unifiedProcessView.selectors';
import {InfoUnitFormComponent} from '@app/components/infoUnit/info-unit-form/info-unit-form.component';
import {ConfirmDialogService, InfoUnitService, NotificationService} from '@app/core/services';

@Component({
  selector: 'do-upv',
  templateUrl: './unifiedProcessView.component.html',
  styleUrls: ['./unifiedProcessView.component.scss']
})
export class UnifiedProcessViewComponent implements OnInit {
  informationUnits$: Observable<InformationUnit[]>;
  selectedInformationUnit$: Observable<InformationUnit>;
  showGrid = true;
  isPartnerNameExist = false;

  @ViewChild(InfoUnitFormComponent, {static: false})
  private infoUnitForm: InfoUnitFormComponent;

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService,
    private confirmDialogService: ConfirmDialogService,
    private notificationService: NotificationService
  ) {
    this.informationUnits$ = store.select(getInformationUnits);
    this.selectedInformationUnit$ = store.select(getSelectedInformationUnit);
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
    this.confirmDialogService
      .afterConfirm('Wollen Sie das Dokument wirklich löschen?', () => this.infoUnitService.delete(infoUnit))
      .subscribe(
        () => this.notificationService.open('Information unit deleted successfully'),
        error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
      );
  }

  saveInfoUnit() {
    this.infoUnitService.saveWithPartner(this.infoUnitForm.getFormValues(), this.isPartnerNameExist)
      .subscribe(
        () => this.notificationService.open('Information unit saved successfully'),
        error => this.notificationService.open(error.message || error, 'Fail', 'snackbar-fail')
      );
  }

  onChangePartnerName(isExist) {
    this.isPartnerNameExist = isExist;
  }
}
