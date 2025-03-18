import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TealUISelectComponent } from "../../atomic/select/select.component";
import { CommonModule } from '@angular/common';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

@Component({
    standalone: true,
    selector: 'tealui-order-select',
    templateUrl: './order-select.component.html',
    styleUrls: ['./order-select.component.scss'],
    imports: [
        CommonModule,
        TealUISelectComponent
    ],
})
export class TealUIOrderSelectComponent {

    orders = [
        { value: PageOrder.Ascending, label: 'Ascending' },
        { value: PageOrder.Descending, label: 'Descending' },
    ]

    _labelAscending: string = 'Ascending';
    _labelDescending: string = 'Descending';

    /*
     * The label for the ascending order.
     */
    @Input() set labelAscending(value: string) {
        this._labelAscending = value;
        this.updateOrders();
    }

    /*
     * The label for the descending
     */
    @Input() set labelDescending(value: string) {
        this._labelDescending = value;
        this.updateOrders();
    }

    /*
        * Updates the orders with the current labels.
        */
    private updateOrders(): void {
        this.orders = [
            { value: PageOrder.Ascending, label: this._labelAscending },
            { value: PageOrder.Descending, label: this._labelDescending },
        ]
    }

    /**
     * The current order.
     */
    @Input() order: PageOrder;

    /**
     * The event emitter for when the order changes.
     */
    @Output() onOrderChange = new EventEmitter<PageOrder>();

    /**
     * Handles the change event.
     * @param param0 {PageOrder} The new order.
     */
    protected handleChange([value]: [PageOrder]): void {
        this.onOrderChange.emit(value);
    }
}