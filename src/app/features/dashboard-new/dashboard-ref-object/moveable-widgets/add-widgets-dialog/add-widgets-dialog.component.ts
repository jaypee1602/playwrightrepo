import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { WidgetName } from '@app/constants';
import { WidgetDescriptor } from '@app/features/dashboard/@types/widget-descriptor.model';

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
    [WidgetName.bankAccountsOverview]: {
      description: 'Here could be some widget description.',
      name: 'Bankkontenübersicht',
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
    [WidgetName.whatHaveIEarned]: {
      description: 'Here could be some widget description.',
      name: 'Was habe ich verdient?',
      selected: false,
    },
    [WidgetName.assets]: {
      description: 'Here could be some widget description.',
      name: 'Vermögensstruktur',
      selected: false,
    },
    // [WidgetName.premilitaryVatReturn]: {
    //   description: 'Here could be some widget description.',
    //   name: 'Umsatzsteuervoranmeldung',
    //   selected: false,
    // },
    // [WidgetName.vendors]: {
    //   description: 'Here could be some widget description.',
    //   name: 'Lieferanten',
    //   selected: false,
    // },
    // [WidgetName.customers]: {
    //   description: 'Here could be some widget description.',
    //   name: 'Kunden',
    //   selected: false,
    // },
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
