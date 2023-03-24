import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { PaymentInstance, PaymentInstanceTypes } from '@app/core/models';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatSort } from '@angular/material/sort';

@UntilDestroy()
@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() public paymentInstances: PaymentInstance[];

  @Output() public notPaidPaymentInstance = new EventEmitter<number>();

  @Output() public selectPaymentInstances = new EventEmitter<PaymentInstance[]>();

  @Output() displaySummary = new EventEmitter();

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this.selection.clear();
      });
    }
  }

  @ViewChild(MatSort) sort: MatSort;

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstance[]>;

  public selection: SelectionModel<PaymentInstance>;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public ngOnInit(): void {
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<PaymentInstance>(true, []);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.paymentInstances) {
      this.dataSource = new MatTableDataSource<any>(this.paymentInstances);
    }
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  public toggle(row: PaymentInstance): void {
    this.selection.toggle(row);
    this.selectPaymentInstances.emit(this.selection.selected);
  }

  public onNotPaidPaymentInstance(id: number): void {
    this.notPaidPaymentInstance.emit(id);
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'partnerCompany',
      'purpose',
      'informationUnitId',
      'dueDate',
      'type',
      'totalDueAmount',
      'action',
    ];
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    this.displaySummary.emit(paymentInstance);
  }
}
