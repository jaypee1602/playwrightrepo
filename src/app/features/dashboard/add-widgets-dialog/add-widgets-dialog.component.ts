import {
  Component,
  EventEmitter,
  Inject,
  Optional,
  Output,
} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { WidgetName } from '@app/constants';
import { WidgetDescriptor } from '../@types/widget-descriptor.model';

declare interface WidgetDescriptorAugmented extends WidgetDescriptor {
  description: string;
  name: string;
  selected: boolean;
}

@Component({
  selector: 'do-add-widget-dialog',
  templateUrl: './add-widgets-dialog.component.html',
  styleUrls: ['./add-widgets-dialog.component.scss'],
})
export class AddWidgetsDialogComponent {
  @Output() onSelectWidgets = new EventEmitter<any>();

  localWidgets: WidgetDescriptorAugmented[];

  private WIDGETS_DATA = {
    [WidgetName.taskManager]: {
      description: 'Here could be some widget description.',
      name: 'Task Manager',
      selected: false,
    },
    [WidgetName.organigram]: {
      description: 'Here could be some widget description.',
      name: 'Organigramm',
      selected: false,
    },
    [WidgetName.overviewChart]: {
      description: 'Here could be some widget description.',
      name: 'Übersicht',
      selected: false,
    },
    [WidgetName.paymentAccountsSum]: {
      description: 'Here could be some widget description.',
      name: 'Payment accounts balance',
      selected: false,
    },
    [WidgetName.creditorsWidget]: {
      description: 'Here could be some widget description.',
      name: 'Kreditoren',
      selected: false,
    },
    [WidgetName.debtorsWidget]: {
      description: 'Here could be some widget description.',
      name: 'Debitoren',
      selected: false,
    },
    [WidgetName.openPositions]: {
      description: 'Here could be some widget description.',
      name: 'Offene Posten',
      selected: false,
    },
    [WidgetName.guv]: {
      description: 'Here could be some widget description.',
      name: 'GuV',
      selected: false,
    },
    [WidgetName.transactionsWidget]: {
      description: 'Here could be some widget description.',
      name: 'Bankbewegungen',
      selected: false,
    },
    [WidgetName.liquidity]: {
      description: 'Here could be some widget description.',
      name: 'Liquidität',
      selected: false,
    },
  };

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    public widgets: WidgetDescriptor[] = [],
  ) {
    this.localWidgets = widgets?.map((widget) => {
      const widgetData = this.WIDGETS_DATA[widget.type] ?? {
        description: '',
        name: '',
        selected: false,
      };

      return { ...widgetData, ...widget };
    });
  }

  selectWidgets() {
    const selectedWidgets = this.localWidgets
      .filter((item) => item.selected)
      .map((widget) => ({ type: widget.type, width: widget.width }));
    this.onSelectWidgets.emit(selectedWidgets);
  }

  checkWidgetSelection() {
    return !this.localWidgets?.some((item) => item.selected);
  }
}
