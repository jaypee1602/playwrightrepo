import {Component, EventEmitter, Inject, OnInit, Optional, Output} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {WIDGET_NAME} from '@app/constants';

@Component({
  selector: 'do-add-widget-dialog',
  templateUrl: './add-widgets-dialog.component.html',
  styleUrls: ['./add-widgets-dialog.component.scss']
})
export class AddWidgetsDialogComponent implements OnInit {

  @Output() onSelectWidgets = new EventEmitter<any>();

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public widgets) {

    (widgets || []).forEach(widget => {
      switch (widget.type) {
        case WIDGET_NAME.taskManager:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Task Manager';
          widget.selected = false;
          break;
        case WIDGET_NAME.organigram:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Organigramm';
          widget.selected = false;
          break;
        case WIDGET_NAME.overviewChart:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Übersicht';
          widget.selected = false;
          break;
        case WIDGET_NAME.paymentAccountsSum:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Payment accounts balance';
          widget.selected = false;
          break;
        case WIDGET_NAME.creditorsWidget:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Kreditoren';
          widget.selected = false;
          break;
        case WIDGET_NAME.debtorsWidget:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Debitoren';
          widget.selected = false;
          break;
        case WIDGET_NAME.openPositions:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Offene Posten';
          widget.selected = false;
          break;
        case WIDGET_NAME.guv:
          widget.description = 'Here could be some widget description.';
          widget.name = 'GuV';
          widget.selected = false;
          break;
        case WIDGET_NAME.transactionsWidget:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Bankbewegungen';
          widget.selected = false;
          break;
        case WIDGET_NAME.liquidity:
          widget.description = 'Here could be some widget description.';
          widget.name = 'Liquidität';
          widget.selected = false;
          break;
        default:
          widget.description = '';
          widget.name = '';
      }
    });
  }

  selectWidgets() {
    const selectedWidgets = this.widgets.filter(item => item.selected).map(widget => ({type: widget.type, width: widget.width}));
    this.onSelectWidgets.emit(selectedWidgets);
  }

  checkWidgetSelection() {
    return this.widgets && !this.widgets.some(item => item.selected);
  }

  ngOnInit() {
  }

}
