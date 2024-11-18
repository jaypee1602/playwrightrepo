import { NgModule } from '@angular/core';
import { MonthTabPanelModule } from '@app/shared/components/month-tab-panel/month-tab-panel.module';
import { SharedModule } from '@app/shared/shared.module';
import { NotMatchedModule } from '@app/features/bank-accounting/matching/not-matched/not-matched.module';
import { MatchedTableComponent } from './matched-table/matched-table.component';
import { MatchedComponent } from './matched.component';

const COMPONENTS_TO_EXPORT = [MatchedComponent, MatchedTableComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, MonthTabPanelModule, NotMatchedModule],
})
export class MatchedModule {}
