import { Component, EventEmitter, input, Input, OnChanges, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { JournalEntryStatus, PaymentAccountType, State, TransactionAssign } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatchingConnection, MatchingEdge } from '@app/shared/grapql/graphql-types';
import { InfoUnitService, UtilsService } from '@app/shared/services/local';

@Component({
  selector: 'do-document-assign-grid',
  templateUrl: './document-assign-grid.component.html',
  styleUrls: ['./document-assign-grid.component.scss'],
})
export class DocumentAssignGridComponent implements OnChanges {
  dataSource: MatTableDataSource<MatchingEdge>;

  journalEntryStatus: typeof JournalEntryStatus;

  displayedColumns = [
    'partner',
    'reference',
    'bookingNote',
    'dateOfPayment',
    'bookingAccount',
    'counterAccount',
    'amount',
    'action',
  ];

  expandedElement: TransactionAssign | null;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  matching = input<MatchingEdge[]>();

  @Input() data: Observable<MatchingConnection>;

  constructor(
    private store: Store<State>,
    protected infoUnitService: InfoUnitService,
    private utilsService: UtilsService,
  ) {
    this.journalEntryStatus = JournalEntryStatus;
  }

  @Input() refObjectId: number;

  @Output() deleteMatching = new EventEmitter<MatchingEdge>();

  ngOnChanges(): void {
    this.data.subscribe((res: MatchingConnection) => {
      this.initTable(res?.edges);
    });
  }

  public isNegativeAmount(documentCategory) {
    return this.utilsService.isNegativeAmount(documentCategory);
  }

  initTable(matching: MatchingEdge[]): void {
    this.dataSource = new MatTableDataSource<MatchingEdge>(matching);
  }

  public isExported(status: string) {
    return this.journalEntryStatus.EXPORTED === status;
  }

  public showDocumentNumber(document) {
    return this.infoUnitService.isCategoryContract(document?.category)
      ? document.contractNumber
      : document.invoiceNumber;
  }
}
