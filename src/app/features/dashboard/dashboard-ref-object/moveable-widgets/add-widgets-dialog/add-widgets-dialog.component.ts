import { Component, EventEmitter, Inject, Optional, Output } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { WidgetName } from '@app/shared/constants';
import { WidgetDescriptor } from '@app/shared/models/widget-descriptor.model';
import { TranslateService } from '@ngx-translate/core';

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
      name: this.translateService.instant('views.dashBoard.bankAccountSummary'),
      selected: false,
    },
    [WidgetName.creditorsWidget]: {
      name: this.translateService.instant('views.partner.creditor'),
      selected: false,
    },
    [WidgetName.debtorsWidget]: {
      name: this.translateService.instant('views.partner.debtor'),
      selected: false,
    },
    [WidgetName.whatHaveIEarned]: {
      name: this.translateService.instant('views.dashBoard.guv'),
      selected: false,
    },
    [WidgetName.assets]: {
      name: this.translateService.instant('views.dashBoard.assetStructure'),
      selected: false,
    },
    [WidgetName.financialAssets]: {
      name: this.translateService.instant('financialAssets.financialAssetsName'),
      selected: false,
    },
  };

  constructor(
    private translateService: TranslateService,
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
