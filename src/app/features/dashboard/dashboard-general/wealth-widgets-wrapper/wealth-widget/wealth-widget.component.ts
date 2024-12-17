import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { WealthWidget, WealthWidgetUnitTypes } from '@app/shared/models/wealth-widget.model';

@Component({
  selector: 'do-wealth-widget',
  templateUrl: './wealth-widget.component.html',
  styleUrls: ['./wealth-widget.component.scss'],
})
export class WealthWidgetComponent {
  routesList = routesList;

  @Input() widgetData: WealthWidget;

  public readonly wealthWidgetUnitTypes = WealthWidgetUnitTypes;

  get totalAssets(): number {
    const { bankAccountValue, financialAssetMarketValue, loanValue } = this.widgetData;
    return bankAccountValue + financialAssetMarketValue - loanValue || 0;
  }

  constructor(private router: Router) {}

  public disableTooltip(value: number | string, amount = 10): boolean {
    return value?.toString()?.length < amount;
  }

  public navigateToTab() {
    if (this.widgetData.unit.id) {
      this.router.navigate([routesList.dashboard, this.widgetData.unit.id]);
    }
  }
}
