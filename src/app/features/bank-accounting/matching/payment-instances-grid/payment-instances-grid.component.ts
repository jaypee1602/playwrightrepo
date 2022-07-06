import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { PaymentInstance } from '@app/core/models';

@Component({
  selector: 'do-payment-instances-grid',
  templateUrl: './payment-instances-grid.component.html',
  styleUrls: ['./payment-instances-grid.component.scss'],
})
export class PaymentInstancesGridComponent implements OnInit, OnChanges {
  public displayedColumns: string[];

  public dataSource: MatTableDataSource<PaymentInstance[]>;

  public selection: SelectionModel<any>;

  @Input() public paymentInstances: PaymentInstance[];

  @Output() public selectPaymentInstances = new EventEmitter();

  @Output() public notPaidPaymentInstance = new EventEmitter<number>();

  public ngOnInit(): void {
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<any>(true, []);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes?.paymentInstances) {
      this.dataSource = new MatTableDataSource<any>(this.paymentInstances);
    }
  }

  public toggle(row: PaymentInstance): void {
    this.selection.toggle(row);
    this.selectPaymentInstances.emit(this.selection.selected);
  }

  public onNotPaidPaymentInstance(id: number) {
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
      'totalAmount',
      'action',
    ];
  }
}
