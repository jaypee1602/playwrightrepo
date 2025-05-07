import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { CategoriesTreeModule } from '@app/shared/components/categories-tree/categories-tree.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { BpaGridComponent } from './bpa-grid/bpa-grid.component';
import { BuhaReviewGridComponent } from './buha-review-grid/buha-review-grid.component';
import { BuhaReviewComponent } from './buha-review.component';
import { SusaReviewGridComponent } from '@app/features/accounting/buha-review/susa-review-grid/susa-review-grid.component';

@NgModule({
  declarations: [BuhaReviewComponent, BuhaReviewGridComponent, SusaReviewGridComponent],
  imports: [RefObjectSelectModule, SharedModule, CardViewModule, CategoriesTreeModule, BpaGridComponent],
  exports: [BuhaReviewComponent],
})
export class BuhaReviewModule {}
