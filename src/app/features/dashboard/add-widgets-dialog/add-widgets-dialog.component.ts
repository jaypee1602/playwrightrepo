import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { WidgetNameOld } from '@app/shared/constants';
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
  @Output() selectWidgets = new EventEmitter<{ type: string; width: number }[]>();

  localWidgets: WidgetDescriptorAugmented[];

  private WIDGETS_DATA = {
    [WidgetNameOld.taskManager]: {
      description: 'Here could be some widget description.',
      name: 'Task Manager',
      selected: false,
    },
    [WidgetNameOld.organigram]: {
      description: 'Here could be some widget description.',
      name: 'Organigramm',
      selected: false,
    },
    [WidgetNameOld.paymentAccountsSum]: {
      description: 'Here could be some widget description.',
      name: 'Payment accounts balance',
      selected: false,
    },
    [WidgetNameOld.creditorsWidget]: {
      description: 'Here could be some widget description.',
      name: 'Kreditoren',
      selected: false,
    },
    [WidgetNameOld.debtorsWidget]: {
      description: 'Here could be some widget description.',
      name: 'Debitoren',
      selected: false,
    },
    [WidgetNameOld.openPositions]: {
      description: 'Here could be some widget description.',
      name: 'Offene Posten',
      selected: false,
    },
    [WidgetNameOld.guv]: {
      description: 'Here could be some widget description.',
      name: 'GuV',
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

  onSelectWidgets(): void {
    const selectedWidgets = this.localWidgets
      .filter((item) => item.selected)
      .map((widget) => ({ type: widget.type, width: widget.width }));
    this.selectWidgets.emit(selectedWidgets);
  }

  checkWidgetSelection(): boolean {
    return !this.localWidgets?.some((item) => item.selected);
  }
}
