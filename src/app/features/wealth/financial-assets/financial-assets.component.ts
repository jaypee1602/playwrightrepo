import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterModule,
} from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';
import { FinancialAssetsGridComponent } from './financial-assets-grid/financial-assets-grid.component';

@Component({
  selector: 'do-financial-assets',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, FinancialAssetsGridComponent],
  template: `
    <div class="column-head">
      <h4 translate>financialAssets.myAssets</h4>
    </div>
    <do-financial-assets-grid />
    <router-outlet></router-outlet>
  `,
})
export class FinancialAssetsComponent {
  // use signal for loading state when modal is open
  loading = signal(false);

  constructor(private readonly router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.loading.set(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.loading.set(false);
      }
    });
  }
}
