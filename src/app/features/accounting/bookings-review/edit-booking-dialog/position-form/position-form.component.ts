import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { CURRENCY_LIST } from '@app/constants';
import {
  Account,
  CostCenter,
  InformationUnit,
  JournalEntry,
  JournalEntrySourceType,
  Partner,
  TaxAccountGroupType,
} from '@app/core/models';
import { FormService, RefObjectService } from '@app/core/services';
import { ReactiveFormComponent } from '@app/shared/abstracts/reactive-form.component';
import { PositionService } from '../position.service';

@Component({
  selector: 'do-position-form',
  templateUrl: './position-form.component.html',
  styleUrls: ['./position-form.component.scss'],
})
export class PositionFormComponent extends ReactiveFormComponent implements OnInit, AfterViewInit {
  @Input() public partner: Partner;

  @Input() public accounts: Account[];

  @Input() public selectedRefObjectId: number;

  @Input() public journalEntries: JournalEntry[];

  @Input() public informationUnit: InformationUnit;

  @Input() public costCenters1: CostCenter[] = [];

  @Input() public costCenters2: CostCenter[] = [];

  @Input() public sourceType: JournalEntrySourceType;

  public positions: any[];

  public refObjectType: string;

  public currencyList = CURRENCY_LIST;

  public isRefObjectTypePerson: boolean;

  public prevTaxGroupType: TaxAccountGroupType;

  public taxAccountGroupType = TaxAccountGroupType;

  constructor(
    formBuilder: FormBuilder,
    private refObjectService: RefObjectService,
    private positionService: PositionService,
    private formService: FormService,
  ) {
    super(formBuilder);
  }

  public ngOnInit(): void {
    this.positions = this.getPositions(this.journalEntries);
    this.refObjectType = this.refObjectService.getRefObjectType(this.selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(this.selectedRefObjectId);
  }

  public ngAfterViewInit(): void {
    this.setPositons(this.positions);
    this.positionService.setformPositions(this.form);
  }

  public onFormSubmit(): void {
    const { positions } = this.form.value;
    if (this.form.valid) {
      const formValue = positions.map((position) =>
        this.formService.createJornalEntryFromPosition(
          position,
          this.partner,
          this.selectedRefObjectId,
          this.sourceType,
        ),
      );
    }
  }

  public onAddPosition(): void {
    this.positions = [...this.positions, null];
  }

  public changeNetto(netto: number, index: number): void {
    this.positionService.changeNetto(netto, index);
  }

  public changeUst(value: number, index: number): void {
    this.positionService.changeUst(value, index);
  }

  public changeBetrag(betrag: number, index: number): void {
    this.positionService.changeBetrag(betrag, index);
  }

  public changeTaxRate(id: number, index: number): void {
    this.positionService.changeTaxRate(id, index);
  }

  private setPositons(positions): void {
    this.form.controls.positions.setValue(positions);
  }

  private getPositions(journalEntries: JournalEntry[]): any[] {
    return journalEntries.map((journalEntry) =>
      this.formService.getPositionFromJournalEntry(journalEntry, this.informationUnit),
    );
  }
}
