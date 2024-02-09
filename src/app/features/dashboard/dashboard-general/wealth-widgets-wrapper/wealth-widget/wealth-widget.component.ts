import { Component, Input } from '@angular/core';
import { WealthWidget, WealthWidgetUnitTypes } from '@app/shared/models/wealth-widget.model';

@Component({
  selector: 'do-wealth-widget',
  templateUrl: './wealth-widget.component.html',
  styleUrls: ['./wealth-widget.component.scss'],
})
export class WealthWidgetComponent {
  @Input() widgetData: WealthWidget;

  public readonly wealthWidgetUnitTypes = WealthWidgetUnitTypes;

  get totalAssets(): number {
    const { bankAccountValue, financialAssetMarketValue, loanValue } = this.widgetData;
    return bankAccountValue + financialAssetMarketValue + loanValue || 0;
  }

  public disableTooltip(value: number | string, amount = 10): boolean {
    return value?.toString()?.length < amount;
  }
}
