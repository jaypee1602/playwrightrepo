import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  Account,
  Category,
  CostCenter,
  InformationUnit,
  JournalEntry,
  PaymentAccountObj,
  RefObject,
} from '@app/core/models';
import { UntilDestroy } from '@ngneat/until-destroy';
import { InfoUnitService, WorkflowService } from '@app/core/services';

@UntilDestroy()
@Component({
  selector: 'do-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.scss'],
})
export class WorkflowComponent {
  private _infoUnit: InformationUnit;

  private selectedRefObjectId: number;

  private selectedCategoryName: string;

  _journalEntries: JournalEntry[] = [];

  paymentAccountObj: PaymentAccountObj;

  isImportantDocument: boolean;

  @Input() set informationUnits(infoUnits: InformationUnit[]) {
    if (infoUnits.length > 1) {
      this.handleMultipleSelection();
    } else {
      [this._infoUnit] = infoUnits;
      this.workflowService.setInitInfoUnit(this._infoUnit);
      this.manageFields(this._infoUnit);
    }
  }

  get infoUnit(): InformationUnit {
    return this._infoUnit;
  }

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    this._journalEntries = [...journalEntries];
  }

  @Input() accounts: Account[];

  @Input() costCenters1: CostCenter[] = [];

  @Input() costCenters2: CostCenter[] = [];

  @Output() isChanged = new EventEmitter<boolean>();

  @Output() selectRefObject = new EventEmitter<number>();

  constructor(private workflowService: WorkflowService, private infoUnitService: InfoUnitService) {}

  manageFields(infoUnit: InformationUnit) {
    const { refObjectId, category, paymentAccountId, paymentAccountType } = infoUnit || {};
    this.selectedRefObjectId = refObjectId;
    this.selectedCategoryName = category;
    this.paymentAccountObj = {
      type: paymentAccountType,
      id: paymentAccountId,
    };
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(category);
  }

  onChangeRefObject(refObject: RefObject): void {
    this.selectedRefObjectId = refObject.id;
    // this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  onChangeCategory(category: Category): void {
    this.selectedCategoryName = category?.name;
    this.isImportantDocument = this.infoUnitService.isCategoryImportantDocument(this.selectedCategoryName);
    // this.handleUserRights(this.selectedRefObjectId, this.selectedCategoryName);
  }

  onPrev(): void {}

  onNext(): void {}

  handleMultipleSelection(): void {}
}
