import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TealUISelectComponent } from "../../atomic/select/select.component";
import { CommonModule } from '@angular/common';

@Component({
    standalone: true,
    selector: 'tealui-limit-select',
    templateUrl: './limit-select.component.html',
    styleUrls: ['./limit-select.component.scss'],
    imports: [
        CommonModule,
        TealUISelectComponent
    ],
})
export class TealUILimitSelectComponent {

    /**
     * The current limit.
     */
    @Input() limit: number;

    /**
     * Event emitted when the limit changes.
     */
    @Output() onLimitChange = new EventEmitter<number>();

    limits = [
        { value: 10, text: '10' },
        { value: 20, text: '20' },
        { value: 50, text: '50' },
        { value: 100, text: '100' }
    ]

    /**
     * Handle the limit change.
     * @param value The new limit.
     */
    handleChange([value]: [number]): void {
        this.onLimitChange.emit(value);
    }
}