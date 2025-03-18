import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TealUIButtonGroupComponent } from '../../atomic/button-group/button-group.component';
import { TealUIButtonComponent } from '../../atomic/button/button.component';
import { CursorPageInfo, PageChangedEvent, PageType } from './cursor-paginator.interface';

@Component({
    selector: 'tealui-cursor-paginator',
    standalone: true,
    templateUrl: './cursor-paginator.component.html',
    styleUrls: ['./cursor-paginator.component.scss'],
    imports: [
        CommonModule,
        TealUIButtonComponent,
        TealUIButtonGroupComponent,
    ],
})
export class TealUICursorPaginatorComponent {

    @Input() pageInfo: CursorPageInfo;
    @Output() onPageChange = new EventEmitter<PageChangedEvent>();

    protected get canPageBackward() {
        return this.pageInfo?.hasPreviousPage;
    }

    protected get canPageForward() {
        return this.pageInfo?.hasNextPage;
    }

    protected handleFastBackward() {
        this.onPageChange.emit({
            cursor: null,
            pageType: PageType.Next,
        });
    }

    protected handleBackward() {
        this.onPageChange.emit({
            cursor: this.pageInfo?.startCursor,
            pageType: PageType.Previous,
        });
    }

    protected handleForward() {
        this.onPageChange.emit({
            cursor: this.pageInfo.endCursor,
            pageType: PageType.Next,
        });
    }

}

export { PageChangedEvent } from "./cursor-paginator.interface";